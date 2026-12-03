import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const suffixesHandler = new Hono()
  .get('/suffixes', (c) => { throw new Error('Not implemented') })
  .get('/suffixes/:suffix', tbValidator('param', Type.Object({ suffix: Type.String() })), (c) => { throw new Error('Not implemented') })
