import { Elysia } from 'elysia'
import {
  DescriptionSchema,
  ErrorTypeSchema,
  FailedRebootWorkspaceRequestsSchema,
  FailedWorkspaceChangeRequestSchema,
  OperationNotSupportedExceptionSchema,
  RebootRequestSchema,
  RebootWorkspaceRequestsSchema,
  RebootWorkspacesRequestSchema,
  RebootWorkspacesResultSchema,
  WorkspaceIdSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceRebootworkspacesModel } from './model'

export const xAmzTargetWorkspacesserviceRebootworkspaces = new Elysia()
  .model({
    Description: DescriptionSchema,
    ErrorType: ErrorTypeSchema,
    FailedRebootWorkspaceRequests: FailedRebootWorkspaceRequestsSchema,
    FailedWorkspaceChangeRequest: FailedWorkspaceChangeRequestSchema,
    OperationNotSupportedException: OperationNotSupportedExceptionSchema,
    RebootRequest: RebootRequestSchema,
    RebootWorkspaceRequests: RebootWorkspaceRequestsSchema,
    RebootWorkspacesRequest: RebootWorkspacesRequestSchema,
    RebootWorkspacesResult: RebootWorkspacesResultSchema,
    WorkspaceId: WorkspaceIdSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.RebootWorkspaces', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkspacesserviceRebootworkspacesModel.RebootWorkspacesHeaders,
    body: 'RebootWorkspacesRequest',
    response: { 200: 'RebootWorkspacesResult', 480: 'OperationNotSupportedException' },
    detail: {
      tags: [],
      description:
        '<p>Reboots the specified WorkSpaces.</p> <p>You cannot reboot a WorkSpace unless its state is <code>AVAILABLE</code> or <code>UNHEALTHY</code>.</p> <p>This operation is asynchronous and returns before the WorkSpaces have rebooted.</p>',
      operationId: 'RebootWorkspaces',
    },
  })
