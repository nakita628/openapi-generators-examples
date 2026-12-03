import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const listHandler = new Hono()
  .get('/list/:list_id', sValidator('param', type({ list_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/list/:list_id/articles', sValidator('param', type({ list_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/list/:list_id/responses', sValidator('param', type({ list_id: 'string' })), (c) => { throw new Error('Not implemented') })
