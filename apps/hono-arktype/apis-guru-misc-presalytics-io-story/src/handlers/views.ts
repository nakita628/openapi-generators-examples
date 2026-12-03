import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const viewsHandler = new Hono()
  .get('/views/:view_id', sValidator('param', type({ view_id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/views/:view_id', sValidator('param', type({ view_id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
