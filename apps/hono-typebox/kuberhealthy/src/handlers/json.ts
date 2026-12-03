import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const jsonHandler = new Hono().get(
  '/json',
  tbValidator('query', Type.Object({ namespace: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
