import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const jobsHandler = new Hono()
  .get('/jobs/db_clock', (c) => { throw new Error('Not implemented') })
  .get(
    '/jobs/completed/count_by_tag',
    sValidator(
      'query',
      z.object({
        horizon_secs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        workspace_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
