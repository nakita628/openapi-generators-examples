import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminConversationsRenameHandler = new Hono().post(
  '/admin.conversations.rename',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      channel_id: z.string().meta({ description: 'The channel to rename.' }),
      name: z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
