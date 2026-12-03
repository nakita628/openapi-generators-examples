import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const recordsHandler = new Hono().get(
  '/records/:field',
  tbValidator('param', Type.Object({ field: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
