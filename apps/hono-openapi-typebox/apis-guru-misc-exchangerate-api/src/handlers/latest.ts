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

export const latestHandler = new Hono().get(
  '/latest/:base_currency',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  base: Type.Optional(
                    Type.String({
                      description: 'The currency code you supplied as base in your request',
                      examples: ['USD'],
                    }),
                  ),
                  date: Type.Optional(
                    Type.String({ description: 'The date these exchange rates are for' }),
                  ),
                  rates: Type.Optional(
                    Type.Record(Type.String(), Type.Number(), {
                      description: 'Each supported currency code in terms of the base currency',
                    }),
                  ),
                  time_last_updated: Type.Optional(
                    Type.Integer({
                      description: 'The epoch time this set of exchange rates was generated',
                      examples: [1556293443],
                    }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Successful response',
      },
      '404': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  error_type: Type.Optional(Type.String()),
                  result: Type.Optional(Type.String()),
                }),
              ),
            ),
          },
        },
        description: 'Currency code not supported',
      },
    },
    summary: 'Returns latest exchange rates in parameter-supplied base currency.',
  }),
  validator('param', toStandardSchemaV1(Type.Object({ base_currency: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
