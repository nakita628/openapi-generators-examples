import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const typesHandler = new Hono()
  .get('/types', (c) => { throw new Error('Not implemented') })
  .get('/types/:type', sValidator('param', type({ type: 'string' })), (c) => { throw new Error('Not implemented') })
