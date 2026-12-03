import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminConversationsEkmListOriginalConnectedChannelInfoHandler = new Hono().get(
  '/admin.conversations.ekm.listOriginalConnectedChannelInfo',
  sValidator(
    'query',
    z.object({
      token: z.string(),
      channel_ids: z.string().exactOptional(),
      team_ids: z.string().exactOptional(),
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
