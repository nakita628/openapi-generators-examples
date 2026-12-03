import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PricingCountryResponseSchema,
  BadRequestErrorResponse,
  NotFoundErrorResponse,
  TooManyRequestsErrorResponse,
  UnauthorizedErrorResponse,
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

export const getPricingHandler = new Hono().get(
  '/get-pricing/outbound/:type',
  describeRoute({
    description: 'Retrieves the pricing information based on the specified country.\n',
    operationId: 'retrievePricingCountry',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PricingCountryResponseSchema)),
          },
        },
        description: 'Pricing information for a specific country.',
      },
      '400': BadRequestErrorResponse,
      '401': UnauthorizedErrorResponse,
      '404': NotFoundErrorResponse,
      '429': TooManyRequestsErrorResponse,
    },
    summary: 'Retrieve outbound pricing for a specific country.',
    tags: ['Pricing'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ type: Type.String() }))),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({ api_key: Type.String(), api_secret: Type.String(), country: Type.String() }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
