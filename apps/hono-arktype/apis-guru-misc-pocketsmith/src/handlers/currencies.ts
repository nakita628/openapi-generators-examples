import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const currenciesHandler = new Hono()
  .get('/currencies', (c) => { throw new Error('Not implemented') })
  .get('/currencies/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
