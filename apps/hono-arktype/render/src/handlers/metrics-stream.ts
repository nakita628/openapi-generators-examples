import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const metricsStreamHandler = new Hono()
  .get('/metrics-stream/:ownerId', sValidator('param', type({ ownerId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/metrics-stream/:ownerId',
    sValidator('param', type({ ownerId: 'string' })),
    sValidator(
      'json',
      type({
        'provider?': type(
          "'BETTER_STACK' | 'GRAFANA' | 'DATADOG' | 'NEW_RELIC' | 'HONEYCOMB' | 'SIGNOZ' | 'GROUNDCOVER' | 'LOGFIRE' | 'CUSTOM'",
        ).describe('Provider to send metrics to'),
        'url?': type('string').describe('The endpoint URL to stream metrics to'),
        'token?': type('string').describe('Authentication token for the metrics stream'),
      }).describe('Input for creating or updating a metrics stream'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/metrics-stream/:ownerId', sValidator('param', type({ ownerId: 'string' })), (c) => { throw new Error('Not implemented') })
