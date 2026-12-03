import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const opikHandler = new Hono().post(
  '/opik/auth-oauth',
  tbValidator('header', Type.Object({ authorization: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
