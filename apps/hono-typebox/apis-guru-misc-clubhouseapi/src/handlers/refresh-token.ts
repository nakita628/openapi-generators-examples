import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const refreshTokenHandler = new Hono().post(
  '/refresh_token',
  tbValidator('json', Type.Object({})),
  (c) => { throw new Error('Not implemented') },
)
