import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const metricsStreamHandler = new Hono()
  .get(
    '/metrics-stream/:ownerId',
    tbValidator('param', Type.Object({ ownerId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/metrics-stream/:ownerId',
    tbValidator('param', Type.Object({ ownerId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          provider: Type.Optional(
            Type.Union(
              [
                Type.Literal('BETTER_STACK'),
                Type.Literal('GRAFANA'),
                Type.Literal('DATADOG'),
                Type.Literal('NEW_RELIC'),
                Type.Literal('HONEYCOMB'),
                Type.Literal('SIGNOZ'),
                Type.Literal('GROUNDCOVER'),
                Type.Literal('LOGFIRE'),
                Type.Literal('CUSTOM'),
              ],
              { description: 'Provider to send metrics to' },
            ),
          ),
          url: Type.Optional(Type.String({ description: 'The endpoint URL to stream metrics to' })),
          token: Type.Optional(
            Type.String({ description: 'Authentication token for the metrics stream' }),
          ),
        },
        { description: 'Input for creating or updating a metrics stream' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metrics-stream/:ownerId',
    tbValidator('param', Type.Object({ ownerId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
