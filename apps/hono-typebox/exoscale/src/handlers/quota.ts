import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const quotaHandler = new Hono()
  .get('/quota/:entity', tbValidator('param', Type.Object({ entity: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get('/quota', (c) => { throw new Error('Not implemented') })
