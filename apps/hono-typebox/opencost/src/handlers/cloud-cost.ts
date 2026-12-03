import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const cloudCostHandler = new Hono().get(
  '/cloudCost',
  tbValidator('query', Type.Object({ window: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
