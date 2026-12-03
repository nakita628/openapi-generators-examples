import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const hiddenBasicAuthHandler = new Hono().get(
  '/hidden-basic-auth/:user/:passwd',
  tbValidator('param', Type.Object({ user: Type.String(), passwd: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
