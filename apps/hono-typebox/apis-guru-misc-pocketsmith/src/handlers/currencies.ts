import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const currenciesHandler = new Hono()
  .get('/currencies', (c) => { throw new Error('Not implemented') })
  .get('/currencies/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
