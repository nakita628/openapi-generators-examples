import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const sendCodeHandler = new Hono().post(
  '/sendCode',
  tbValidator('json', Type.Object({ email: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
