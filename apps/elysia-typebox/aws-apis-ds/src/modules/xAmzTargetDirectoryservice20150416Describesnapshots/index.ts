import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  DescribeSnapshotsRequestSchema,
  DescribeSnapshotsResultSchema,
  DirectoryIdSchema,
  EntityDoesNotExistExceptionSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  LimitSchema,
  NextTokenSchema,
  ServiceExceptionSchema,
  SnapshotSchema,
  SnapshotIdSchema,
  SnapshotIdsSchema,
  SnapshotNameSchema,
  SnapshotStatusSchema,
  SnapshotTypeSchema,
  SnapshotsSchema,
  StartTimeSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416DescribesnapshotsModel } from './model'

export const xAmzTargetDirectoryservice20150416Describesnapshots = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    DescribeSnapshotsRequest: DescribeSnapshotsRequestSchema,
    DescribeSnapshotsResult: DescribeSnapshotsResultSchema,
    DirectoryId: DirectoryIdSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    Limit: LimitSchema,
    NextToken: NextTokenSchema,
    ServiceException: ServiceExceptionSchema,
    Snapshot: SnapshotSchema,
    SnapshotId: SnapshotIdSchema,
    SnapshotIds: SnapshotIdsSchema,
    SnapshotName: SnapshotNameSchema,
    SnapshotStatus: SnapshotStatusSchema,
    SnapshotType: SnapshotTypeSchema,
    Snapshots: SnapshotsSchema,
    StartTime: StartTimeSchema,
  })
  .post(
    '/#X-Amz-Target=DirectoryService_20150416.DescribeSnapshots',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetDirectoryservice20150416DescribesnapshotsModel.DescribeSnapshotsQuery,
      headers: XAmzTargetDirectoryservice20150416DescribesnapshotsModel.DescribeSnapshotsHeaders,
      body: 'DescribeSnapshotsRequest',
      response: {
        200: 'DescribeSnapshotsResult',
        480: 'EntityDoesNotExistException',
        481: 'InvalidParameterException',
        482: 'InvalidNextTokenException',
        483: 'ClientException',
        484: 'ServiceException',
      },
      detail: {
        tags: [],
        description:
          '<p>Obtains information about the directory snapshots that belong to this account.</p> <p>This operation supports pagination with the use of the <i>NextToken</i> request and response parameters. If more results are available, the <i>DescribeSnapshots.NextToken</i> member contains a token that you pass in the next call to <a>DescribeSnapshots</a> to retrieve the next set of items.</p> <p>You can also specify a maximum number of return results with the <i>Limit</i> parameter.</p>',
        operationId: 'DescribeSnapshots',
      },
    },
  )
