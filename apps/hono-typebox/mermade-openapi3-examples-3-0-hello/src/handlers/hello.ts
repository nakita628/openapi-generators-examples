import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const helloHandler = new Hono().get(
  '/hello',
  tbValidator('query', Type.Object({ name: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
