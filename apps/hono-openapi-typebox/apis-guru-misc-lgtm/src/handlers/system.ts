import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { HealthSchema, MetricSchema, MetricsListSchema } from '../components'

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

export const systemHandler = new Hono()
  .get(
    '/system/health',
    describeRoute({
      description:
        'Return an indication of whether the application is working as expected (up) or needs  attention (down). \n\\> The `description` and `details` fields are reported only if the request includes an access token for a user account that has administration rights for this LGTM server.\n',
      operationId: 'getHealth',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { healthExample: { $ref: '#/components/examples/healthExample' } },
              schema: resolver(toStandardSchemaV1(HealthSchema)),
            },
          },
          description: 'The application is up.',
        },
        '503': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(HealthSchema)) } },
          description: 'The application is down.',
        },
      },
      security: [{ 'access-token': [] }],
      summary: "Get a summary of the application's health",
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/metrics',
    describeRoute({
      description:
        'LGTM administrators can use this endpoint to list the usage metrics that are available to download.\n',
      operationId: 'getMetrics',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { metricsExample: { $ref: '#/components/examples/metricsExample' } },
              schema: resolver(toStandardSchemaV1(MetricsListSchema)),
            },
          },
          description: 'The metric identifiers and descriptions are returned.',
        },
      },
      security: [{ 'access-token': [] }],
      summary: 'Get the identifiers and descriptions of the usage metrics',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/metrics/:metric-id',
    describeRoute({
      description:
        'LGTM administrators can download usage data using this endpoint. The response includes up to 1000 values for the specified metric and reports the date-time that each value was calculated. There is normally one value per day.\n',
      operationId: 'getMetric',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { metricExample: { $ref: '#/components/examples/metricExample' } },
              schema: resolver(toStandardSchemaV1(MetricSchema)),
            },
          },
          description: 'Success. Requested data returned.',
        },
      },
      security: [{ 'access-token': [] }],
      summary: 'Get the computed values of the specified metric',
      tags: ['System'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'metric-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
