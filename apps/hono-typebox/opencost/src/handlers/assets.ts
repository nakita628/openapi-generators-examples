import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const assetsHandler = new Hono().get(
  '/assets',
  tbValidator('query', Type.Object({ window: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
