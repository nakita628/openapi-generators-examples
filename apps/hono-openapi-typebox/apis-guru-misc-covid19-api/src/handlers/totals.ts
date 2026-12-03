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

export const totalsHandler = new Hono().get(
  '/totals',
  describeRoute({
    description: 'Get latest data for whole world.',
    operationId: 'getLatestTotals',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Array(
                  Type.Object({
                    confirmed: Type.Optional(Type.Integer()),
                    critical: Type.Optional(Type.Integer()),
                    deaths: Type.Optional(Type.Integer()),
                    lastChange: Type.Optional(Type.String({ format: 'date-time' })),
                    lastUpdate: Type.Optional(Type.String({ format: 'date-time' })),
                    recovered: Type.Optional(Type.Integer()),
                  }),
                ),
              ),
            ),
          },
          'application/xml': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Array(
                  Type.Object({
                    confirmed: Type.Optional(Type.Integer()),
                    critical: Type.Optional(Type.Integer()),
                    deaths: Type.Optional(Type.Integer()),
                    lastChange: Type.Optional(Type.String({ format: 'date-time' })),
                    lastUpdate: Type.Optional(Type.String({ format: 'date-time' })),
                    recovered: Type.Optional(Type.Integer()),
                  }),
                ),
              ),
            ),
          },
        },
        description: 'Latest data about COVID-19 for whole world',
      },
    },
    summary: 'getLatestTotals',
    tags: ['Totals'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('xml')], { default: 'json' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
