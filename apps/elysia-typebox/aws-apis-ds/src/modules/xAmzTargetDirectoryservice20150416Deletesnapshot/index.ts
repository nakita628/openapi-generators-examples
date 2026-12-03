import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  DeleteSnapshotRequestSchema,
  DeleteSnapshotResultSchema,
  EntityDoesNotExistExceptionSchema,
  InvalidParameterExceptionSchema,
  ServiceExceptionSchema,
  SnapshotIdSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416DeletesnapshotModel } from './model'

export const xAmzTargetDirectoryservice20150416Deletesnapshot = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    DeleteSnapshotRequest: DeleteSnapshotRequestSchema,
    DeleteSnapshotResult: DeleteSnapshotResultSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    SnapshotId: SnapshotIdSchema,
  })
  .post('/#X-Amz-Target=DirectoryService_20150416.DeleteSnapshot', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDirectoryservice20150416DeletesnapshotModel.DeleteSnapshotHeaders,
    body: 'DeleteSnapshotRequest',
    response: {
      200: 'DeleteSnapshotResult',
      480: 'EntityDoesNotExistException',
      481: 'InvalidParameterException',
      482: 'ClientException',
      483: 'ServiceException',
    },
    detail: {
      tags: [],
      description: 'Deletes a directory snapshot.',
      operationId: 'DeleteSnapshot',
    },
  })
