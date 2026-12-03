import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const currenciesHandler = new Hono()
  .get('/currencies', (c) => { throw new Error('Not implemented') })
  .get('/currencies/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
