import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const stagesHandler = new Hono()
  .get('/stages', (c) => { throw new Error('Not implemented') })
  .get('/stages/:stage', tbValidator('param', Type.Object({ stage: Type.String() })), (c) => { throw new Error('Not implemented') })
