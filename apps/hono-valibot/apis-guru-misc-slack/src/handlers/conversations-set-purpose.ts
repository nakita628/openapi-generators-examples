import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const conversationsSetPurposeHandler = new Hono().post(
  '/conversations.setPurpose',
  sValidator('header', v.partial(v.object({ token: v.string() }))),
  sValidator(
    'form',
    v.partial(
      v.object({
        channel: v.pipe(v.string(), v.description('Conversation to set the purpose of')),
        purpose: v.pipe(v.string(), v.description('A new, specialer purpose')),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
