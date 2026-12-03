import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const webhookInstancesHandler = new Hono()
  .get('/webhook_instances/', (c) => { throw new Error('Not implemented') })
  .delete('/webhook_instances/:guid', sValidator('param', type({ guid: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
