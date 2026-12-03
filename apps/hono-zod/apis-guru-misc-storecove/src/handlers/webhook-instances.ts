import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const webhookInstancesHandler = new Hono()
  .get('/webhook_instances/', (c) => { throw new Error('Not implemented') })
  .delete('/webhook_instances/:guid', sValidator('param', z.object({ guid: z.uuid() })), (c) => { throw new Error('Not implemented') })
