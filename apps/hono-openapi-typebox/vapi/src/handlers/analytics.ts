import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AnalyticsQueryDTOSchema, AnalyticsQueryResultSchema } from '../components'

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

export const analyticsHandler = new Hono().post(
  '/analytics',
  describeRoute({
    operationId: 'AnalyticsController_query',
    summary: 'Create Analytics Queries',
    responses: {
      '200': {
        description: '',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(Type.Array(AnalyticsQueryResultSchema))),
          },
        },
      },
      '201': { description: '' },
    },
    tags: ['Analytics'],
    security: [{ bearer: [] }],
  }),
  validator('json', toStandardSchemaV1(AnalyticsQueryDTOSchema)),
  (c) => { throw new Error('Not implemented') },
)
