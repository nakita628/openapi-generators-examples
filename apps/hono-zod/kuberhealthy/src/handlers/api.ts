import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .get(
    '/api/events',
    sValidator('query', z.object({ namespace: z.string(), healthcheck: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logs',
    sValidator(
      'query',
      z.object({
        namespace: z.string(),
        healthcheck: z.string(),
        pod: z.string(),
        format: z.literal('text'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logs/stream',
    sValidator(
      'query',
      z.object({ namespace: z.string(), healthcheck: z.string(), pod: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/run',
    sValidator('query', z.object({ namespace: z.string(), healthcheck: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
