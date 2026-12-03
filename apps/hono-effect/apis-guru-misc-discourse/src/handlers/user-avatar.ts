import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const userAvatarHandler = new Hono().post(
  '/user_avatar/:username/refresh_gravatar.json',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
