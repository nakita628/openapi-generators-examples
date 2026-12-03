import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  SyncAckDeleteDtoSchema,
  SyncAckDtoSchema,
  SyncAckSetDtoSchema,
  SyncStreamDtoSchema,
} from '../components'

export const syncHandler = new Hono()
  .get(
    '/sync/ack',
    describeRoute({
      description: 'Retrieve the synchronization acknowledgments for the current session.',
      operationId: 'getSyncAck',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SyncAckDtoSchema))),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve acknowledgements',
      tags: ['Sync'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/ack',
    describeRoute({
      description:
        'Send a list of synchronization acknowledgements to confirm that the latest changes have been received.',
      operationId: 'sendSyncAck',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Acknowledge changes',
      tags: ['Sync'],
    }),
    validator('json', Schema.toStandardSchemaV1(SyncAckSetDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sync/ack',
    describeRoute({
      description: 'Delete specific synchronization acknowledgments.',
      operationId: 'deleteSyncAck',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Delete acknowledgements',
      tags: ['Sync'],
    }),
    validator('json', Schema.toStandardSchemaV1(SyncAckDeleteDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/stream',
    describeRoute({
      description:
        'Retrieve a JSON lines streamed response of changes for synchronization. This endpoint is used by the mobile app to efficiently stay up to date with changes.',
      operationId: 'getSyncStream',
      responses: { '200': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Stream sync changes',
      tags: ['Sync'],
    }),
    validator('json', Schema.toStandardSchemaV1(SyncStreamDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
