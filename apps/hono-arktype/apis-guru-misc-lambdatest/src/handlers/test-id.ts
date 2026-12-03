import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const testIdHandler = new Hono()
  .get('/:test_id', sValidator('param', type({ test_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/:test_id/zip', sValidator('param', type({ test_id: 'string' })), (c) => { throw new Error('Not implemented') })
