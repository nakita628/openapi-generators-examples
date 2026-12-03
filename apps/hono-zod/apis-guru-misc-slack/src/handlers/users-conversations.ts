import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usersConversationsHandler = new Hono().get(
  '/users.conversations',
  sValidator(
    'query',
    z.object({
      token: z.string().exactOptional(),
      user: z.string().exactOptional(),
      types: z.string().exactOptional(),
      exclude_archived: z.stringbool().exactOptional(),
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
