import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const sendpasswordHandler = new Hono().post(
  '/sendpassword',
  tbValidator('query', Type.Object({ email: Type.String({ format: 'email' }) })),
  (c) => { throw new Error('Not implemented') },
)
