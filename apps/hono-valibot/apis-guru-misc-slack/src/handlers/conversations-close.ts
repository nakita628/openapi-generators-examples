import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const conversationsCloseHandler = new Hono().post(
  '/conversations.close',
  sValidator('header', v.partial(v.object({ token: v.string() }))),
  sValidator(
    'form',
    v.partial(v.object({ channel: v.pipe(v.string(), v.description('Conversation to close.')) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
