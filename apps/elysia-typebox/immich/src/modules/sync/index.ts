import { Elysia, t } from 'elysia'
import {
  SyncAckDeleteDtoSchema,
  SyncAckDtoSchema,
  SyncAckSetDtoSchema,
  SyncEntityTypeSchema,
  SyncRequestTypeSchema,
  SyncStreamDtoSchema,
} from '../../components/schemas'
import { SyncModel } from './model'

export const sync = new Elysia()
  .model({
    SyncAckDeleteDto: SyncAckDeleteDtoSchema,
    SyncAckDto: SyncAckDtoSchema,
    SyncAckSetDto: SyncAckSetDtoSchema,
    SyncEntityType: SyncEntityTypeSchema,
    SyncRequestType: SyncRequestTypeSchema,
    SyncStreamDto: SyncStreamDtoSchema,
  })
  .get('/sync/ack', () => { throw new Error('Not implemented') }, {
    response: { 200: SyncModel.getSyncAckResponse200 },
    detail: {
      tags: ['Sync'],
      summary: 'Retrieve acknowledgements',
      description: 'Retrieve the synchronization acknowledgments for the current session.',
      operationId: 'getSyncAck',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/sync/ack', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SyncAckSetDto',
    response: { 204: t.Void() },
    detail: {
      tags: ['Sync'],
      summary: 'Acknowledge changes',
      description:
        'Send a list of synchronization acknowledgements to confirm that the latest changes have been received.',
      operationId: 'sendSyncAck',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/sync/ack', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SyncAckDeleteDto',
    response: { 204: t.Void() },
    detail: {
      tags: ['Sync'],
      summary: 'Delete acknowledgements',
      description: 'Delete specific synchronization acknowledgments.',
      operationId: 'deleteSyncAck',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/sync/stream', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SyncStreamDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Sync'],
      summary: 'Stream sync changes',
      description:
        'Retrieve a JSON lines streamed response of changes for synchronization. This endpoint is used by the mobile app to efficiently stay up to date with changes.',
      operationId: 'getSyncStream',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
