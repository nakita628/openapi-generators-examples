import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const seriesHandler = new Hono()
  .get('/series', (c) => { throw new Error('Not implemented') })
  .get('/series/:serie', sValidator('param', type({ serie: 'string' })), (c) => { throw new Error('Not implemented') })
