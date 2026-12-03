import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  RequestIdSchema,
  MetaSchema,
  ErrorResponseSchema,
  CountryDefinitionSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const countriesHandler = new Hono().get(
  '/countries',
  describeRoute({
    operationId: 'list-countries',
    summary: 'List Paddle countries',
    description:
      'Returns a list of countries known to the Paddle platform, including the currency used for\nautomatic price conversion and whether Paddle supports sales to customers there.\n\nThe response is not paginated.',
    responses: {
      '200': {
        description: 'The request has succeeded.',
        headers: { 'Request-Id': { required: true, schema: RequestIdSchema } },
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({ data: Type.Array(CountryDefinitionSchema), meta: MetaSchema }),
              ),
            ),
            examples: {
              'List countries (200)': {
                summary: 'List countries (200)',
                value: {
                  data: [
                    {
                      iso: 'US',
                      iso3: 'USA',
                      name: 'UNITED STATES',
                      printable_name: 'United States',
                      uses_postal_code: true,
                      transaction_currency: 'USD',
                      payout_currency: 'USD',
                      allow_sales: true,
                      has_regions: false,
                      tax_mode: 'external',
                    },
                    {
                      iso: 'GB',
                      iso3: 'GBR',
                      name: 'UNITED KINGDOM',
                      printable_name: 'United Kingdom',
                      uses_postal_code: true,
                      transaction_currency: 'GBP',
                      payout_currency: 'GBP',
                      allow_sales: true,
                      has_regions: false,
                      tax_mode: 'internal',
                    },
                    {
                      iso: 'DE',
                      iso3: 'DEU',
                      name: 'GERMANY',
                      printable_name: 'Germany',
                      uses_postal_code: true,
                      transaction_currency: 'EUR',
                      payout_currency: 'EUR',
                      allow_sales: true,
                      has_regions: false,
                      tax_mode: 'internal',
                    },
                    {
                      iso: 'UA',
                      iso3: 'UKR',
                      name: 'UKRAINE',
                      printable_name: 'Ukraine',
                      uses_postal_code: false,
                      transaction_currency: 'UAH',
                      payout_currency: 'USD',
                      allow_sales: true,
                      has_regions: true,
                      tax_mode: 'internal',
                    },
                    {
                      iso: 'JP',
                      iso3: 'JPN',
                      name: 'JAPAN',
                      printable_name: 'Japan',
                      uses_postal_code: false,
                      transaction_currency: 'JPY',
                      payout_currency: 'USD',
                      allow_sales: true,
                      has_regions: false,
                      tax_mode: 'internal',
                    },
                  ],
                  meta: { request_id: 'd2f61b0a-8c47-4f9e-b0a3-3f5c1e9a7b42' },
                },
              },
            },
          },
        },
      },
      default: {
        description: 'An unexpected error response.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
        },
      },
    },
    tags: ['Countries'],
    externalDocs: {
      url: 'https://developer.paddle.com/api-reference/countries/list-countries',
      description: 'List countries',
    },
    security: [],
  }),
  (c) => { throw new Error('Not implemented') },
)
