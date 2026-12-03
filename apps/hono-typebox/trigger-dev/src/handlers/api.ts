import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { EventRequestSchema, CreateBatchRequestSchema } from '../components'

export const apiHandler = new Hono()
  .post('/api/v1/events', tbValidator('json', EventRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/v3/batches', tbValidator('json', CreateBatchRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v3/batches/:batchId/items',
    tbValidator('param', Type.Object({ batchId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
