import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const metricsStreamHandler = new Hono()
  .get(
    '/metrics-stream/:ownerId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/metrics-stream/:ownerId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.optionalKey(
            Schema.Literals([
              'BETTER_STACK',
              'GRAFANA',
              'DATADOG',
              'NEW_RELIC',
              'HONEYCOMB',
              'SIGNOZ',
              'GROUNDCOVER',
              'LOGFIRE',
              'CUSTOM',
            ]).annotate({ description: 'Provider to send metrics to' }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ description: 'The endpoint URL to stream metrics to' }),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({ description: 'Authentication token for the metrics stream' }),
          ),
        }).annotate({ description: 'Input for creating or updating a metrics stream' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metrics-stream/:ownerId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
