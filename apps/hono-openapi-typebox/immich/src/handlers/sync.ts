import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  SyncAckDeleteDtoSchema,
  SyncAckDtoSchema,
  SyncAckSetDtoSchema,
  SyncStreamDtoSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(Type.Array(SyncAckDtoSchema))),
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
    validator('json', toStandardSchemaV1(SyncAckSetDtoSchema)),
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
    validator('json', toStandardSchemaV1(SyncAckDeleteDtoSchema)),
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
    validator('json', toStandardSchemaV1(SyncStreamDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
