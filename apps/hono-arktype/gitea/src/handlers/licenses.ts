import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const licensesHandler = new Hono()
  .get('/licenses', (c) => { throw new Error('Not implemented') })
  .get('/licenses/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
