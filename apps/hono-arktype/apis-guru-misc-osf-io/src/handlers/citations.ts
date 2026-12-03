import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const citationsHandler = new Hono()
  .get('/citations/styles/', (c) => { throw new Error('Not implemented') })
  .get('/citations/styles/:style_id/', sValidator('param', type({ style_id: 'string' })), (c) => { throw new Error('Not implemented') })
