import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const antichessHandler = new Hono().get(
  '/antichess',
  tbValidator('query', Type.Object({ fen: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
