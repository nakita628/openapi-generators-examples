import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminConversationsInviteHandler = new Hono().post(
  '/admin.conversations.invite',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      channel_id: z
        .string()
        .meta({ description: 'The channel that the users will be invited to.' }),
      user_ids: z.string().meta({ description: 'The users to invite.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
