import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  EntityDoesNotExistExceptionSchema,
  InvalidParameterExceptionSchema,
  RestoreFromSnapshotRequestSchema,
  RestoreFromSnapshotResultSchema,
  ServiceExceptionSchema,
  SnapshotIdSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416RestorefromsnapshotModel } from './model'

export const xAmzTargetDirectoryservice20150416Restorefromsnapshot = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    RestoreFromSnapshotRequest: RestoreFromSnapshotRequestSchema,
    RestoreFromSnapshotResult: RestoreFromSnapshotResultSchema,
    ServiceException: ServiceExceptionSchema,
    SnapshotId: SnapshotIdSchema,
  })
  .post('/#X-Amz-Target=DirectoryService_20150416.RestoreFromSnapshot', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDirectoryservice20150416RestorefromsnapshotModel.RestoreFromSnapshotHeaders,
    body: 'RestoreFromSnapshotRequest',
    response: {
      200: 'RestoreFromSnapshotResult',
      480: 'EntityDoesNotExistException',
      481: 'InvalidParameterException',
      482: 'ClientException',
      483: 'ServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Restores a directory using an existing directory snapshot.</p> <p>When you restore a directory from a snapshot, any changes made to the directory after the snapshot date are overwritten.</p> <p>This action returns as soon as the restore operation is initiated. You can monitor the progress of the restore operation by calling the <a>DescribeDirectories</a> operation with the directory identifier. When the <b>DirectoryDescription.Stage</b> value changes to <code>Active</code>, the restore operation is complete.</p>',
      operationId: 'RestoreFromSnapshot',
    },
  })
