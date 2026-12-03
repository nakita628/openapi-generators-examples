import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SyncAckDeleteDtoSchema, SyncAckSetDtoSchema, SyncStreamDtoSchema } from '../components'

export const syncHandler = new Hono()
  .get('/sync/ack', (c) => { throw new Error('Not implemented') })
  .post('/sync/ack', sValidator('json', Schema.toStandardSchemaV1(SyncAckSetDtoSchema)), (c) => { throw new Error('Not implemented') })
  .delete(
    '/sync/ack',
    sValidator('json', Schema.toStandardSchemaV1(SyncAckDeleteDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/stream',
    sValidator('json', Schema.toStandardSchemaV1(SyncStreamDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
