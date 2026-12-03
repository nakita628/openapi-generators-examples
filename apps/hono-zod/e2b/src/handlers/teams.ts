import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const teamsHandler = new Hono()
  .get(
    '/teams/:teamID/metrics',
    sValidator('param', z.object({ teamID: z.string() })),
    sValidator(
      'query',
      z.object({
        start: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        end: z.coerce
          .bigint()
          .pipe(z.int64().min(0n))
          .meta({
            description:
              'Unix timestamp for the end of the interval, in seconds, for which the metrics',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamID/metrics/max',
    sValidator('param', z.object({ teamID: z.string() })),
    sValidator(
      'query',
      z.object({
        start: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        end: z.coerce
          .bigint()
          .pipe(z.int64().min(0n))
          .meta({
            description:
              'Unix timestamp for the end of the interval, in seconds, for which the metrics',
          })
          .exactOptional(),
        metric: z.enum(['concurrent_sandboxes', 'sandbox_start_rate']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
