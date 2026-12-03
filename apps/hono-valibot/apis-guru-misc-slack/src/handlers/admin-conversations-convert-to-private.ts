import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminConversationsConvertToPrivateHandler = new Hono().post(
  '/admin.conversations.convertToPrivate',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.object({
      channel_id: v.pipe(v.string(), v.description('The channel to convert to private.')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
