import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const userAvatarHandler = new Hono().post(
  '/user_avatar/:username/refresh_gravatar.json',
  sValidator('param', z.object({ username: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
