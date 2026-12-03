import { Elysia } from 'elysia'
import {
  ArchiveNameSchema,
  ConcurrentModificationExceptionSchema,
  DeleteArchiveRequestSchema,
  DeleteArchiveResponseSchema,
  InternalExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsDeletearchiveModel } from './model'

export const xAmzTargetAwseventsDeletearchive = new Elysia()
  .model({
    ArchiveName: ArchiveNameSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteArchiveRequest: DeleteArchiveRequestSchema,
    DeleteArchiveResponse: DeleteArchiveResponseSchema,
    InternalException: InternalExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.DeleteArchive', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsDeletearchiveModel.DeleteArchiveHeaders,
    body: 'DeleteArchiveRequest',
    response: {
      200: 'DeleteArchiveResponse',
      480: 'ConcurrentModificationException',
      481: 'ResourceNotFoundException',
      482: 'InternalException',
    },
    detail: {
      tags: [],
      description: 'Deletes the specified archive.',
      operationId: 'DeleteArchive',
    },
  })
