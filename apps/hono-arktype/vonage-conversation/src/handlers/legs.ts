import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const legsHandler = new Hono()
  .get('/legs', (c) => { throw new Error('Not implemented') })
  .delete('/legs/:leg_id', sValidator('param', type({ leg_id: 'string' })), (c) => { throw new Error('Not implemented') })
