import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EventRequestSchema, CreateBatchRequestSchema } from '../components'

export const apiHandler = new Hono()
  .post('/api/v1/events', sValidator('json', EventRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/v3/batches', sValidator('json', CreateBatchRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v3/batches/:batchId/items',
    sValidator('param', v.object({ batchId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
