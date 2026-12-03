import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DescribeWorkspaceSnapshotsRequestSchema,
  DescribeWorkspaceSnapshotsResultSchema,
  InvalidParameterValuesExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SnapshotSchema,
  SnapshotListSchema,
  TimestampSchema,
  WorkspaceIdSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceDescribeworkspacesnapshotsModel } from './model'

export const xAmzTargetWorkspacesserviceDescribeworkspacesnapshots = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DescribeWorkspaceSnapshotsRequest: DescribeWorkspaceSnapshotsRequestSchema,
    DescribeWorkspaceSnapshotsResult: DescribeWorkspaceSnapshotsResultSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Snapshot: SnapshotSchema,
    SnapshotList: SnapshotListSchema,
    Timestamp: TimestampSchema,
    WorkspaceId: WorkspaceIdSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.DescribeWorkspaceSnapshots', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetWorkspacesserviceDescribeworkspacesnapshotsModel.DescribeWorkspaceSnapshotsHeaders,
    body: 'DescribeWorkspaceSnapshotsRequest',
    response: {
      200: 'DescribeWorkspaceSnapshotsResult',
      480: 'InvalidParameterValuesException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Describes the snapshots for the specified WorkSpace.',
      operationId: 'DescribeWorkspaceSnapshots',
    },
  })
