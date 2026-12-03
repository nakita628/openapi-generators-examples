import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  DirectoryIdSchema,
  EntityDoesNotExistExceptionSchema,
  GetSnapshotLimitsRequestSchema,
  GetSnapshotLimitsResultSchema,
  LimitSchema,
  ManualSnapshotsLimitReachedSchema,
  ServiceExceptionSchema,
  SnapshotLimitsSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416GetsnapshotlimitsModel } from './model'

export const xAmzTargetDirectoryservice20150416Getsnapshotlimits = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    DirectoryId: DirectoryIdSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    GetSnapshotLimitsRequest: GetSnapshotLimitsRequestSchema,
    GetSnapshotLimitsResult: GetSnapshotLimitsResultSchema,
    Limit: LimitSchema,
    ManualSnapshotsLimitReached: ManualSnapshotsLimitReachedSchema,
    ServiceException: ServiceExceptionSchema,
    SnapshotLimits: SnapshotLimitsSchema,
  })
  .post('/#X-Amz-Target=DirectoryService_20150416.GetSnapshotLimits', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDirectoryservice20150416GetsnapshotlimitsModel.GetSnapshotLimitsHeaders,
    body: 'GetSnapshotLimitsRequest',
    response: {
      200: 'GetSnapshotLimitsResult',
      480: 'EntityDoesNotExistException',
      481: 'ClientException',
      482: 'ServiceException',
    },
    detail: {
      tags: [],
      description: 'Obtains the manual snapshot limits for a directory.',
      operationId: 'GetSnapshotLimits',
    },
  })
