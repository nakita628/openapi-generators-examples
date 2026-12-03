import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const metricsStreamHandler = new Hono()
  .get(
    '/metrics-stream/:ownerId',
    sValidator('param', z.object({ ownerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/metrics-stream/:ownerId',
    sValidator('param', z.object({ ownerId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          provider: z
            .enum([
              'BETTER_STACK',
              'GRAFANA',
              'DATADOG',
              'NEW_RELIC',
              'HONEYCOMB',
              'SIGNOZ',
              'GROUNDCOVER',
              'LOGFIRE',
              'CUSTOM',
            ])
            .meta({ description: 'Provider to send metrics to' })
            .exactOptional(),
          url: z
            .string()
            .meta({ description: 'The endpoint URL to stream metrics to' })
            .exactOptional(),
          token: z
            .string()
            .meta({ description: 'Authentication token for the metrics stream' })
            .exactOptional(),
        })
        .meta({ description: 'Input for creating or updating a metrics stream' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metrics-stream/:ownerId',
    sValidator('param', z.object({ ownerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
