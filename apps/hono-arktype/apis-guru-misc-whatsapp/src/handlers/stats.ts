import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const statsHandler = new Hono()
  .get('/stats/app', sValidator('query', type({ 'format?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/stats/db', sValidator('query', type({ 'format?': 'string' })), (c) => { throw new Error('Not implemented') })
