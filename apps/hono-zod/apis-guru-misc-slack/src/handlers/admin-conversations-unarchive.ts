import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminConversationsUnarchiveHandler = new Hono().post(
  '/admin.conversations.unarchive',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({ channel_id: z.string().meta({ description: 'The channel to unarchive.' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
