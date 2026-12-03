import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const moderationHandler = new Hono().get(
  '/moderation/chat/user/:userId',
  sValidator('param', z.object({ userId: z.string() })),
  sValidator('query', z.object({ accessToken: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
