import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  CreateSnapshotRequestSchema,
  CreateSnapshotResultSchema,
  DirectoryIdSchema,
  EntityDoesNotExistExceptionSchema,
  InvalidParameterExceptionSchema,
  ServiceExceptionSchema,
  SnapshotIdSchema,
  SnapshotLimitExceededExceptionSchema,
  SnapshotNameSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416CreatesnapshotModel } from './model'

export const xAmzTargetDirectoryservice20150416Createsnapshot = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    CreateSnapshotRequest: CreateSnapshotRequestSchema,
    CreateSnapshotResult: CreateSnapshotResultSchema,
    DirectoryId: DirectoryIdSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    SnapshotId: SnapshotIdSchema,
    SnapshotLimitExceededException: SnapshotLimitExceededExceptionSchema,
    SnapshotName: SnapshotNameSchema,
  })
  .post('/#X-Amz-Target=DirectoryService_20150416.CreateSnapshot', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDirectoryservice20150416CreatesnapshotModel.CreateSnapshotHeaders,
    body: 'CreateSnapshotRequest',
    response: {
      200: 'CreateSnapshotResult',
      480: 'EntityDoesNotExistException',
      481: 'InvalidParameterException',
      482: 'SnapshotLimitExceededException',
      483: 'ClientException',
      484: 'ServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a snapshot of a Simple AD or Microsoft AD directory in the Amazon Web Services cloud.</p> <note> <p>You cannot take snapshots of AD Connector directories.</p> </note>',
      operationId: 'CreateSnapshot',
    },
  })
