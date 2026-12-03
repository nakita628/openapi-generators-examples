import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const atomicHandler = new Hono().get(
  '/atomic',
  tbValidator('query', Type.Object({ fen: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
