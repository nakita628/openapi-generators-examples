import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const stopHandler = new Hono().put(
  '/stop/:test_id',
  tbValidator('param', Type.Object({ test_id: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
