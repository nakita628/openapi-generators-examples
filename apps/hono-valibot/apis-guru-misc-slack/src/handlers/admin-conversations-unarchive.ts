import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminConversationsUnarchiveHandler = new Hono().post(
  '/admin.conversations.unarchive',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.object({ channel_id: v.pipe(v.string(), v.description('The channel to unarchive.')) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
