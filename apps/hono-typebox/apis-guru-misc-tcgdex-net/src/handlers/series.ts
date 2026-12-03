import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const seriesHandler = new Hono()
  .get('/series', (c) => { throw new Error('Not implemented') })
  .get('/series/:serie', tbValidator('param', Type.Object({ serie: Type.String() })), (c) => { throw new Error('Not implemented') })
