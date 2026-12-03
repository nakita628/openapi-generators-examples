import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const conversationsJoinHandler = new Hono().post(
  '/conversations.join',
  sValidator('header', v.partial(v.object({ token: v.string() }))),
  sValidator(
    'form',
    v.partial(
      v.object({ channel: v.pipe(v.string(), v.description('ID of conversation to join')) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
