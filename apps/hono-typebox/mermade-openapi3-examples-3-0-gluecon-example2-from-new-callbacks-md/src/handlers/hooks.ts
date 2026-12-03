import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const hooksHandler = new Hono()
  .post('/hooks', (c) => { throw new Error('Not implemented') })
  .delete('/hooks/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
