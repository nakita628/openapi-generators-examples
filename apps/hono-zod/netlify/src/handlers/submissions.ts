import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const submissionsHandler = new Hono()
  .get(
    '/submissions/:submission_id',
    sValidator('param', z.object({ submission_id: z.string() })),
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/submissions/:submission_id',
    sValidator('param', z.object({ submission_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
