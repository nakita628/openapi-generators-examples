import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const tagsHandler = new Hono().get(
  '/tags/streams',
  sValidator(
    'query',
    z.object({
      tag_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      first: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
