import { Elysia } from 'elysia'
import {
  ConnectionStateSchema,
  DescribeWorkspacesConnectionStatusRequestSchema,
  DescribeWorkspacesConnectionStatusResultSchema,
  InvalidParameterValuesExceptionSchema,
  PaginationTokenSchema,
  TimestampSchema,
  WorkspaceConnectionStatusSchema,
  WorkspaceConnectionStatusListSchema,
  WorkspaceIdSchema,
  WorkspaceIdListSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceDescribeworkspacesconnectionstatusModel } from './model'

export const xAmzTargetWorkspacesserviceDescribeworkspacesconnectionstatus = new Elysia()
  .model({
    ConnectionState: ConnectionStateSchema,
    DescribeWorkspacesConnectionStatusRequest: DescribeWorkspacesConnectionStatusRequestSchema,
    DescribeWorkspacesConnectionStatusResult: DescribeWorkspacesConnectionStatusResultSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    PaginationToken: PaginationTokenSchema,
    Timestamp: TimestampSchema,
    WorkspaceConnectionStatus: WorkspaceConnectionStatusSchema,
    WorkspaceConnectionStatusList: WorkspaceConnectionStatusListSchema,
    WorkspaceId: WorkspaceIdSchema,
    WorkspaceIdList: WorkspaceIdListSchema,
  })
  .post(
    '/#X-Amz-Target=WorkspacesService.DescribeWorkspacesConnectionStatus',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetWorkspacesserviceDescribeworkspacesconnectionstatusModel.DescribeWorkspacesConnectionStatusHeaders,
      body: 'DescribeWorkspacesConnectionStatusRequest',
      response: {
        200: 'DescribeWorkspacesConnectionStatusResult',
        480: 'InvalidParameterValuesException',
      },
      detail: {
        tags: [],
        description: 'Describes the connection status of the specified WorkSpaces.',
        operationId: 'DescribeWorkspacesConnectionStatus',
      },
    },
  )
