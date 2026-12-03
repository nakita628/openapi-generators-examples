import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const licensesHandler = new Hono()
  .get('/licenses', (c) => { throw new Error('Not implemented') })
  .get('/licenses/:name', tbValidator('param', Type.Object({ name: Type.String() })), (c) => { throw new Error('Not implemented') })
