import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const targetsHandler = new Hono()
  .get(
    '/targets',
    sValidator(
      'query',
      z.object({ scrapePool: z.string().exactOptional(), state: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/metadata',
    sValidator(
      'query',
      z.object({
        match_target: z.string().exactOptional(),
        metric: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/relabel_steps',
    sValidator('query', z.object({ scrapePool: z.string(), labels: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
