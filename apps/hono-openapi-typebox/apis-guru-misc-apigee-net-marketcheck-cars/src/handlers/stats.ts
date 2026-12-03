import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DailyStatsSchema, ErrorSchema } from '../components'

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

export const statsHandler = new Hono().get(
  '/stats/car',
  describeRoute({
    description: 'National, state and city level stats for price, miles and dom',
    operationId: 'getDailyStats',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(DailyStatsSchema)) } },
        description: 'Data with Market averages and stats',
      },
      default: {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: 'Error',
      },
    },
    summary: 'Price, Miles and Days on Market stats',
    tags: ['Cars Market API'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        api_key: Type.Optional(Type.String()),
        country: Type.Optional(
          Type.Union([Type.Literal('us'), Type.Literal('ca')], { default: 'us' }),
        ),
        car_type: Type.Optional(
          Type.Union([Type.Literal('new'), Type.Literal('used')], { default: 'used' }),
        ),
        ymm: Type.Optional(Type.String()),
        ymmt: Type.Optional(Type.String()),
        taxonomy_vin: Type.Optional(Type.String()),
        vin: Type.Optional(Type.String()),
        state: Type.Optional(Type.String()),
        city_state: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
