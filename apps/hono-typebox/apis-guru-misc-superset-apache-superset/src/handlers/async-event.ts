import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const asyncEventHandler = new Hono().get(
  '/async_event/',
  tbValidator('query', Type.Object({ last_id: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
