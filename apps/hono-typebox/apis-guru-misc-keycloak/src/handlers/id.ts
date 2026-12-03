import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const idHandler = new Hono().get(
  '/:id/name',
  tbValidator('param', Type.Object({ id: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
