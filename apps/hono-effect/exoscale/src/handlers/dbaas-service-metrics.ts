import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const dbaasServiceMetricsHandler = new Hono().post(
  '/dbaas-service-metrics/:service-name',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': Schema.String }))),
  sValidator(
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
