import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const authHandler = new Hono().post(
  '/auth',
  tbValidator('query', Type.Object({ client_id: Type.String(), client_secret: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
