import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const moderationHandler = new Hono().get(
  '/moderation/chat/user/:userId',
  sValidator('param', type({ userId: 'string' })),
  sValidator('query', type({ accessToken: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
