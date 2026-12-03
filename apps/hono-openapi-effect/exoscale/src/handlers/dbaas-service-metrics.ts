import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const dbaasServiceMetricsHandler = new Hono().post(
  '/dbaas-service-metrics/:service-name',
  describeRoute({
    tags: ['dbaas'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({ metrics: Schema.optionalKey(Schema.Struct({})) }),
              ),
            ),
          },
        },
      },
    },
    description: 'Get metrics of DBaaS service',
    summary: 'Get metrics of DBaaS service',
    operationId: 'get-dbaas-service-metrics',
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': Schema.String }))),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        period: Schema.optionalKey(
          Schema.Literals(['hour', 'week', 'year', 'month', 'day']).annotate({
            description: 'Metrics time period (default: hour)',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
