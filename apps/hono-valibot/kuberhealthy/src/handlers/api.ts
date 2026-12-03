import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono()
  .get(
    '/api/events',
    sValidator('query', v.object({ namespace: v.string(), healthcheck: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logs',
    sValidator(
      'query',
      v.object({
        namespace: v.string(),
        healthcheck: v.string(),
        pod: v.string(),
        format: v.literal('text'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logs/stream',
    sValidator(
      'query',
      v.object({ namespace: v.string(), healthcheck: v.string(), pod: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/run',
    sValidator('query', v.object({ namespace: v.string(), healthcheck: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
