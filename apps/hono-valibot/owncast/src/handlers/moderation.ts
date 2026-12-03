import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const moderationHandler = new Hono().get(
  '/moderation/chat/user/:userId',
  sValidator('param', v.object({ userId: v.string() })),
  sValidator('query', v.object({ accessToken: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
