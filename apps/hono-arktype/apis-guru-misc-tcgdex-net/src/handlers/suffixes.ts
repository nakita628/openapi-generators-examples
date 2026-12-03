import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const suffixesHandler = new Hono()
  .get('/suffixes', (c) => { throw new Error('Not implemented') })
  .get('/suffixes/:suffix', sValidator('param', type({ suffix: 'string' })), (c) => { throw new Error('Not implemented') })
