import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const metricsStreamHandler = new Hono()
  .get(
    '/metrics-stream/:ownerId',
    sValidator('param', v.object({ ownerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/metrics-stream/:ownerId',
    sValidator('param', v.object({ ownerId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            provider: v.pipe(
              v.picklist([
                'BETTER_STACK',
                'GRAFANA',
                'DATADOG',
                'NEW_RELIC',
                'HONEYCOMB',
                'SIGNOZ',
                'GROUNDCOVER',
                'LOGFIRE',
                'CUSTOM',
              ]),
              v.description('Provider to send metrics to'),
            ),
            url: v.pipe(v.string(), v.description('The endpoint URL to stream metrics to')),
            token: v.pipe(v.string(), v.description('Authentication token for the metrics stream')),
          }),
        ),
        v.description('Input for creating or updating a metrics stream'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metrics-stream/:ownerId',
    sValidator('param', v.object({ ownerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
