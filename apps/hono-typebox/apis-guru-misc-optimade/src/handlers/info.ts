import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const infoHandler = new Hono()
  .get('/info', (c) => { throw new Error('Not implemented') })
  .get('/info/:entry', tbValidator('param', Type.Object({ entry: Type.String() })), (c) => { throw new Error('Not implemented') })
