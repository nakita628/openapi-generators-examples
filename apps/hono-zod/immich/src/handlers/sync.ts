import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { SyncAckDeleteDtoSchema, SyncAckSetDtoSchema, SyncStreamDtoSchema } from '../components'

export const syncHandler = new Hono()
  .get('/sync/ack', (c) => { throw new Error('Not implemented') })
  .post('/sync/ack', sValidator('json', SyncAckSetDtoSchema), (c) => { throw new Error('Not implemented') })
  .delete('/sync/ack', sValidator('json', SyncAckDeleteDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/sync/stream', sValidator('json', SyncStreamDtoSchema), (c) => { throw new Error('Not implemented') })
