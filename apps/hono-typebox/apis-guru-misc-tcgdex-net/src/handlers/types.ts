import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const typesHandler = new Hono()
  .get('/types', (c) => { throw new Error('Not implemented') })
  .get('/types/:type', tbValidator('param', Type.Object({ type: Type.String() })), (c) => { throw new Error('Not implemented') })
