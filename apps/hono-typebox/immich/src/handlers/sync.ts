import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { SyncAckDeleteDtoSchema, SyncAckSetDtoSchema, SyncStreamDtoSchema } from '../components'

export const syncHandler = new Hono()
  .get('/sync/ack', (c) => { throw new Error('Not implemented') })
  .post('/sync/ack', tbValidator('json', SyncAckSetDtoSchema), (c) => { throw new Error('Not implemented') })
  .delete('/sync/ack', tbValidator('json', SyncAckDeleteDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/sync/stream', tbValidator('json', SyncStreamDtoSchema), (c) => { throw new Error('Not implemented') })
