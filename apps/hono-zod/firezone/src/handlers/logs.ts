import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const logsHandler = new Hono()
  .get('/logs/:log_id', sValidator('param', z.object({ log_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/logs',
    sValidator(
      'query',
      z.object({
        type: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        page_cursor: z.string().exactOptional(),
        begin: z.string().exactOptional(),
        end: z.string().exactOptional(),
        actor_id: z.string().exactOptional(),
        actor_email: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
