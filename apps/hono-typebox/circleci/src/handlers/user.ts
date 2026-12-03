import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const userHandler = new Hono().get(
  '/user/:id',
  tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
  (c) => { throw new Error('Not implemented') },
)
