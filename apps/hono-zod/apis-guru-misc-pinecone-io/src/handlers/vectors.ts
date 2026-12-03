import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  DeleteRequestSchema,
  FetchRequestSchema,
  UpdateRequestSchema,
  UpsertRequestSchema,
} from '../components'

export const vectorsHandler = new Hono()
  .post('/vectors/delete', sValidator('json', DeleteRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/vectors/fetch', sValidator('json', FetchRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/vectors/update', sValidator('json', UpdateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/vectors/upsert', sValidator('json', UpsertRequestSchema), (c) => { throw new Error('Not implemented') })
