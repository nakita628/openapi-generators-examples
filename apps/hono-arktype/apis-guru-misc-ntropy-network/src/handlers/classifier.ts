import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const classifierHandler = new Hono()
  .get('/classifier/business/batch/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/classifier/consumer/batch/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
