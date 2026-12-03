import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const sessionHandler = new Hono().post(
  '/session/forgot_password.json',
  tbValidator('json', Type.Object({ login: Type.String() }, { additionalProperties: false })),
  (c) => { throw new Error('Not implemented') },
)
