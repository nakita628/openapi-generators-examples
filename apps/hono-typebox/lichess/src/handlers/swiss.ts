import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const swissHandler = new Hono().get(
  '/swiss/:id.trf',
  tbValidator('param', Type.Object({ id: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
