import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const cacheHandler = new Hono().delete(
  '/cache/:source_id',
  tbValidator('param', Type.Object({ source_id: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
