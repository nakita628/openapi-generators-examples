import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const pastWebinarsHandler = new Hono()
  .get(
    '/past_webinars/:WebinarUUID/absentees',
    sValidator('param', z.object({ WebinarUUID: z.string() })),
    sValidator(
      'query',
      z.object({
        occurrence_id: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/past_webinars/:webinarId/files',
    sValidator('param', z.object({ webinarId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/past_webinars/:webinarId/instances',
    sValidator('param', z.object({ webinarId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/past_webinars/:webinarId/participants',
    sValidator('param', z.object({ webinarId: z.string() })),
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/past_webinars/:webinarId/polls',
    sValidator('param', z.object({ webinarId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/past_webinars/:webinarId/qa',
    sValidator('param', z.object({ webinarId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
