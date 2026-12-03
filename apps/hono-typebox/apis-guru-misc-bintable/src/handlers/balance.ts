import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const balanceHandler = new Hono().get(
  '/balance',
  tbValidator('query', Type.Object({ api_key: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
