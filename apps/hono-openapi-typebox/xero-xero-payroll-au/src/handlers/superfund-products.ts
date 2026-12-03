import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SuperFundProductsSchema, APIExceptionSchema } from '../components'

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

export const superfundProductsHandler = new Hono().get(
  '/SuperfundProducts',
  describeRoute({
    security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
    tags: ['PayrollAu'],
    operationId: 'getSuperfundProducts',
    summary: 'Retrieves superfund products',
    responses: {
      '200': {
        description: 'search results matching criteria',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(SuperFundProductsSchema)),
            example: {
              Id: '00000000-0000-0000-0000-000000000000',
              Status: 'OK',
              ProviderName: 'provider-name',
              DateTimeUTC: '/Date(1573570720295)/',
              SuperFundProducts: [
                {
                  USI: 'OSF0001AU',
                  ABN: '24248426878',
                  ProductName: 'Accumulate Plus (Commonwealth Bank Group Super)',
                },
              ],
            },
          },
        },
      },
      '400': {
        description: 'validation error for a bad request',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(APIExceptionSchema)) },
        },
      },
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({ ABN: Type.Optional(Type.String()), USI: Type.Optional(Type.String()) }),
    ),
  ),
  validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
