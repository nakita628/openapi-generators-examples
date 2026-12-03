import { Elysia } from 'elysia'
import {
  ErrorBaseSchema,
  BatchResponseSchema,
  ObjectIDsSchema,
  TaskIDSchema,
} from '../../components/schemas'
import { ChunkedbatchModel } from './model'

export const chunkedbatch = new Elysia()
  .model({
    ErrorBase: ErrorBaseSchema,
    BatchResponse: BatchResponseSchema,
    ObjectIDs: ObjectIDsSchema,
    TaskID: TaskIDSchema,
  })
  .get('/chunkedBatch', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChunkedbatchModel.chunkedBatchQuery,
    response: { 200: ChunkedbatchModel.chunkedBatchResponse200, 400: 'ErrorBase' },
    detail: {
      tags: ['search'],
      summary: 'Replace all records in an index',
      description:
        'Helper: Chunks the given `objects` list in subset of 1000 elements max in order to make it fit in `batch` requests.\n',
      operationId: 'chunkedBatch',
    },
  })
