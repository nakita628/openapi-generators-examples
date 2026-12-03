import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const webhookInstancesHandler = new Hono()
  .get('/webhook_instances/', (c) => { throw new Error('Not implemented') })
  .delete(
    '/webhook_instances/:guid',
    tbValidator('param', Type.Object({ guid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
