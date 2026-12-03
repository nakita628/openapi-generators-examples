import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const configHandler = new Hono().get(
  '/config',
  tbValidator('header', Type.Object({ authorization: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
