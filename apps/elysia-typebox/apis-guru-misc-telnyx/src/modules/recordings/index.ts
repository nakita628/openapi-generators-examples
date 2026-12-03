import { Elysia, t } from 'elysia'
import { PaginationMetaSchema, RecordingSchema } from '../../components/schemas'
import { RecordingsModel } from './model'

export const recordings = new Elysia()
  .model({ PaginationMeta: PaginationMetaSchema, Recording: RecordingSchema })
  .get('/recordings', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecordingsModel.listRecordingsQuery,
    response: { 200: RecordingsModel.listRecordingsResponse200, 401: t.Void(), 422: t.Void() },
    detail: {
      tags: ['Recordings Commands'],
      summary: 'List recordings',
      description: 'Lists recordings for the authenticated user',
      operationId: 'listRecordings',
    },
  })
  .get('/recordings/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RecordingsModel.retrieveRecordingParams,
    response: { 200: RecordingsModel.retrieveRecordingResponse200, 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Recordings Commands'],
      summary: 'Retrieve a recording',
      description: "Retrieve a recording from the authenticated user's recordings",
      operationId: 'retrieveRecording',
    },
  })
