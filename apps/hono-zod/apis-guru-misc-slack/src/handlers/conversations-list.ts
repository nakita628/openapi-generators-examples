import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const conversationsListHandler = new Hono().get(
  '/conversations.list',
  sValidator(
    'query',
    z.object({
      token: z.string().exactOptional(),
      exclude_archived: z.stringbool().exactOptional(),
      types: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
