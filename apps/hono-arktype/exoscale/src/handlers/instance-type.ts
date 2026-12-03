import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const instanceTypeHandler = new Hono()
  .get('/instance-type/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/instance-type', (c) => { throw new Error('Not implemented') })
