import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { HealthSchema, MetricSchema, MetricsListSchema } from '../components'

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
              schema: resolver(Schema.toStandardSchemaV1(HealthSchema)),
            },
          },
          description: 'The application is up.',
        },
        '503': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(HealthSchema)) },
          },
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
              schema: resolver(Schema.toStandardSchemaV1(MetricsListSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(MetricSchema)),
            },
          },
          description: 'Success. Requested data returned.',
        },
      },
      security: [{ 'access-token': [] }],
      summary: 'Get the computed values of the specified metric',
      tags: ['System'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'metric-id': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
