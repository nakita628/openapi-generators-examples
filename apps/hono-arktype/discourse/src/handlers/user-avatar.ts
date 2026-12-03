import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const userAvatarHandler = new Hono().post(
  '/user_avatar/:username/refresh_gravatar.json',
  sValidator('param', type({ username: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
