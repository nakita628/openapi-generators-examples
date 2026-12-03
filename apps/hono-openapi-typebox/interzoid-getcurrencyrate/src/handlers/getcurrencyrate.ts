import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const getcurrencyrateHandler = new Hono().get(
  '/getcurrencyrate',
  describeRoute({
    description:
      'Use a currency symbol (EUR, GBP, CNY, JPY, AUD, etc.) to obtain a live currency foreign exchange rate for one US Dollar. See the API home page for list of all supported currencies.',
    operationId: 'getcurrencyrate',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  Code: Type.Optional(Type.String()),
                  Country: Type.Optional(Type.String()),
                  Credits: Type.Optional(Type.String()),
                  Name: Type.Optional(Type.String()),
                  Rate: Type.Optional(Type.String()),
                  Symbol: Type.Optional(Type.String()),
                }),
              ),
            ),
          },
        },
        description: 'Currency rate data to one US Dollar',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '404': { description: 'currency symbol not found' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Gets a foreign currency rate for one US Dollar',
    tags: ['Currency Rates'],
  }),
  validator(
    'query',
    toStandardSchemaV1(Type.Object({ license: Type.String(), symbol: Type.String() })),
  ),
  (c) => { throw new Error('Not implemented') },
)
