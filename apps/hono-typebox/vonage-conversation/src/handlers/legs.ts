import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const legsHandler = new Hono()
  .get('/legs', (c) => { throw new Error('Not implemented') })
  .delete('/legs/:leg_id', tbValidator('param', Type.Object({ leg_id: Type.String() })), (c) => { throw new Error('Not implemented') })
