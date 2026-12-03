import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const userAvatarHandler = new Hono().post(
  '/user_avatar/:username/refresh_gravatar.json',
  tbValidator('param', Type.Object({ username: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
