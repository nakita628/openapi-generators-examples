import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const moderationHandler = new Hono().get(
  '/moderation/chat/user/:userId',
  tbValidator('param', Type.Object({ userId: Type.String() })),
  tbValidator('query', Type.Object({ accessToken: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
