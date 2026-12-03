import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const connectionsHandler = new Hono()
  .get('/Connections', sValidator('query', type({ 'authEventId?': 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/Connections/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
