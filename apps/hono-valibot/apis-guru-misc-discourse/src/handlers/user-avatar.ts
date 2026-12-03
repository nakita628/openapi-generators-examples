import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const userAvatarHandler = new Hono().post(
  '/user_avatar/:username/refresh_gravatar.json',
  sValidator('param', v.object({ username: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
