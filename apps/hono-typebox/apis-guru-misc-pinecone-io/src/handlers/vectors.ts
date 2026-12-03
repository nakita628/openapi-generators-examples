import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  DeleteRequestSchema,
  FetchRequestSchema,
  UpdateRequestSchema,
  UpsertRequestSchema,
} from '../components'

export const vectorsHandler = new Hono()
  .post('/vectors/delete', tbValidator('json', DeleteRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/vectors/fetch', tbValidator('json', FetchRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/vectors/update', tbValidator('json', UpdateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/vectors/upsert', tbValidator('json', UpsertRequestSchema), (c) => { throw new Error('Not implemented') })
