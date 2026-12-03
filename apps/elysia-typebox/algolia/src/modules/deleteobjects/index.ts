import { Elysia } from 'elysia'
import {
  ErrorBaseSchema,
  BatchResponseSchema,
  ObjectIDsSchema,
  TaskIDSchema,
} from '../../components/schemas'
import { DeleteobjectsModel } from './model'

export const deleteobjects = new Elysia()
  .model({
    ErrorBase: ErrorBaseSchema,
    BatchResponse: BatchResponseSchema,
    ObjectIDs: ObjectIDsSchema,
    TaskID: TaskIDSchema,
  })
  .post('/deleteObjects', ({ query }) => { throw new Error('Not implemented') }, {
    query: DeleteobjectsModel.deleteObjectsQuery,
    response: { 200: DeleteobjectsModel.deleteObjectsResponse200, 400: 'ErrorBase' },
    detail: {
      tags: ['search'],
      summary: 'Deletes every records for the given objectIDs',
      description:
        'Helper: Deletes every records for the given objectIDs. The `chunkedBatch` helper splits this into `batch` requests with at most 1,000 objectIDs each.\n',
      operationId: 'deleteObjects',
    },
  })
