import { Elysia } from 'elysia'
import {
  DescriptionSchema,
  ErrorTypeSchema,
  FailedRebuildWorkspaceRequestsSchema,
  FailedWorkspaceChangeRequestSchema,
  OperationNotSupportedExceptionSchema,
  RebuildRequestSchema,
  RebuildWorkspaceRequestsSchema,
  RebuildWorkspacesRequestSchema,
  RebuildWorkspacesResultSchema,
  WorkspaceIdSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceRebuildworkspacesModel } from './model'

export const xAmzTargetWorkspacesserviceRebuildworkspaces = new Elysia()
  .model({
    Description: DescriptionSchema,
    ErrorType: ErrorTypeSchema,
    FailedRebuildWorkspaceRequests: FailedRebuildWorkspaceRequestsSchema,
    FailedWorkspaceChangeRequest: FailedWorkspaceChangeRequestSchema,
    OperationNotSupportedException: OperationNotSupportedExceptionSchema,
    RebuildRequest: RebuildRequestSchema,
    RebuildWorkspaceRequests: RebuildWorkspaceRequestsSchema,
    RebuildWorkspacesRequest: RebuildWorkspacesRequestSchema,
    RebuildWorkspacesResult: RebuildWorkspacesResultSchema,
    WorkspaceId: WorkspaceIdSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.RebuildWorkspaces', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkspacesserviceRebuildworkspacesModel.RebuildWorkspacesHeaders,
    body: 'RebuildWorkspacesRequest',
    response: { 200: 'RebuildWorkspacesResult', 480: 'OperationNotSupportedException' },
    detail: {
      tags: [],
      description:
        '<p>Rebuilds the specified WorkSpace.</p> <p>You cannot rebuild a WorkSpace unless its state is <code>AVAILABLE</code>, <code>ERROR</code>, <code>UNHEALTHY</code>, <code>STOPPED</code>, or <code>REBOOTING</code>.</p> <p>Rebuilding a WorkSpace is a potentially destructive action that can result in the loss of data. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/reset-workspace.html">Rebuild a WorkSpace</a>.</p> <p>This operation is asynchronous and returns before the WorkSpaces have been completely rebuilt.</p>',
      operationId: 'RebuildWorkspaces',
    },
  })
