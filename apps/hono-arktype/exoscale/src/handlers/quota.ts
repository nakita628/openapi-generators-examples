import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const quotaHandler = new Hono()
  .get('/quota/:entity', sValidator('param', type({ entity: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/quota', (c) => { throw new Error('Not implemented') })
