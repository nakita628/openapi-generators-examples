import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const conversationsKickHandler = new Hono().post(
  '/conversations.kick',
  sValidator('header', v.partial(v.object({ token: v.string() }))),
  sValidator(
    'form',
    v.partial(
      v.object({
        channel: v.pipe(v.string(), v.description('ID of conversation to remove user from.')),
        user: v.pipe(v.string(), v.description('User ID to be removed.')),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
