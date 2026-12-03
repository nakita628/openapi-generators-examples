import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const topJsonHandler = new Hono().get(
  '/top.json',
  tbValidator('query', Type.Object({ period: Type.Optional(Type.String()) })),
  tbValidator('header', Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
