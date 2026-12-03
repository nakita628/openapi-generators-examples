import { Elysia } from 'elysia'
import {
  ErrorBaseSchema,
  BatchResponseSchema,
  ObjectIDsSchema,
  TaskIDSchema,
} from '../../components/schemas'
import { PartialupdateobjectsModel } from './model'

export const partialupdateobjects = new Elysia()
  .model({
    ErrorBase: ErrorBaseSchema,
    BatchResponse: BatchResponseSchema,
    ObjectIDs: ObjectIDsSchema,
    TaskID: TaskIDSchema,
  })
  .post('/partialUpdateObjects', ({ query }) => { throw new Error('Not implemented') }, {
    query: PartialupdateobjectsModel.partialUpdateObjectsQuery,
    response: { 200: PartialupdateobjectsModel.partialUpdateObjectsResponse200, 400: 'ErrorBase' },
    detail: {
      tags: ['search'],
      summary:
        'Replaces object content of all the given objects according to their respective `objectID` field',
      description:
        'Helper: Replaces object content of all the given objects according to their respective `objectID` field. The `chunkedBatch` helper splits this into `batch` requests with at most 1,000 objects each.\n',
      operationId: 'partialUpdateObjects',
    },
  })
