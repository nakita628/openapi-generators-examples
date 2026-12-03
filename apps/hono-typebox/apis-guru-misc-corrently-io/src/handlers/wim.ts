import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const wimHandler = new Hono().get(
  '/wim/status',
  tbValidator('query', Type.Object({ vid: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
