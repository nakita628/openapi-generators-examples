import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const statsHandler = new Hono()
  .get('/stats', (c) => { throw new Error('Not implemented') })
  .get('/stats/history', sValidator('query', type({ 'keys?': 'string' })), (c) => { throw new Error('Not implemented') })
