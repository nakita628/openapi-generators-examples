import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { OutliersRequestSchema, TimeSeriesOutliersResponseSchema } from '../components'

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

export const outlierHandler = new Hono().post(
  '/outlier',
  describeRoute({
    description:
      'Identify outliers (single and repetitive spikes, seasonality, masked outliers, trend and level jumps, amongst other topics) and use for cleansing of the history stream prior to forecast claculation. Depending on math model used, this approach often improves results dramatically, as it removes disturbances.',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(Type.Array(TimeSeriesOutliersResponseSchema))),
          },
          'text/json': {
            schema: resolver(toStandardSchemaV1(Type.Array(TimeSeriesOutliersResponseSchema))),
          },
          'text/plain': {
            schema: resolver(toStandardSchemaV1(Type.Array(TimeSeriesOutliersResponseSchema))),
          },
        },
        description: 'Success',
      },
    },
    summary: 'Get outlier',
    tags: ['Insight-Driven Planning (Forecast & Optimization)'],
  }),
  validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
  validator('json', toStandardSchemaV1(OutliersRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
