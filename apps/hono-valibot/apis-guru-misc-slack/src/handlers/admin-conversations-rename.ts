import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminConversationsRenameHandler = new Hono().post(
  '/admin.conversations.rename',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.object({
      channel_id: v.pipe(v.string(), v.description('The channel to rename.')),
      name: v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
