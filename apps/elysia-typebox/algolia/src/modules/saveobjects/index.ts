import { Elysia } from 'elysia'
import {
  ErrorBaseSchema,
  BatchResponseSchema,
  ObjectIDsSchema,
  TaskIDSchema,
} from '../../components/schemas'
import { SaveobjectsModel } from './model'

export const saveobjects = new Elysia()
  .model({
    ErrorBase: ErrorBaseSchema,
    BatchResponse: BatchResponseSchema,
    ObjectIDs: ObjectIDsSchema,
    TaskID: TaskIDSchema,
  })
  .get('/saveObjects', ({ query }) => { throw new Error('Not implemented') }, {
    query: SaveobjectsModel.saveObjectsQuery,
    response: { 200: SaveobjectsModel.saveObjectsResponse200, 400: 'ErrorBase' },
    detail: {
      tags: ['search'],
      summary: 'Saves the given array of objects in the given index',
      description:
        'Helper: Saves the given array of objects in the given index. The `chunkedBatch` helper splits this into `batch` requests with at most 1,000 objects each.\n',
      operationId: 'saveObjects',
    },
  })
