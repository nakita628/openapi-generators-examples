import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const conversationsInfoHandler = new Hono().get(
  '/conversations.info',
  sValidator(
    'query',
    z.object({
      token: z.string().exactOptional(),
      channel: z.string().exactOptional(),
      include_locale: z.stringbool().exactOptional(),
      include_num_members: z.stringbool().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
