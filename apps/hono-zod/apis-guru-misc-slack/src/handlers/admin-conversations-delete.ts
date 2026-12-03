import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminConversationsDeleteHandler = new Hono().post(
  '/admin.conversations.delete',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({ channel_id: z.string().meta({ description: 'The channel to delete.' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
