import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const resolveHandler = new Hono().get(
  '/resolve',
  tbValidator('query', Type.Object({ url: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
