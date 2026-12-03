import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const avatarHandler = new Hono().get(
  '/avatar/contact/:contactId',
  sValidator('param', z.object({ contactId: z.string() })),
  sValidator(
    'query',
    z.object({
      rc_uid: z.string().exactOptional(),
      rc_token: z.string().exactOptional(),
      format: z
        .string()
        .meta({ examples: ['png'] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
