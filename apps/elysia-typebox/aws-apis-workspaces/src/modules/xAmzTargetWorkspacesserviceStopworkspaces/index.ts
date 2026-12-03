import { Elysia } from 'elysia'
import {
  DescriptionSchema,
  ErrorTypeSchema,
  FailedStopWorkspaceRequestsSchema,
  FailedWorkspaceChangeRequestSchema,
  StopRequestSchema,
  StopWorkspaceRequestsSchema,
  StopWorkspacesRequestSchema,
  StopWorkspacesResultSchema,
  WorkspaceIdSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceStopworkspacesModel } from './model'

export const xAmzTargetWorkspacesserviceStopworkspaces = new Elysia()
  .model({
    Description: DescriptionSchema,
    ErrorType: ErrorTypeSchema,
    FailedStopWorkspaceRequests: FailedStopWorkspaceRequestsSchema,
    FailedWorkspaceChangeRequest: FailedWorkspaceChangeRequestSchema,
    StopRequest: StopRequestSchema,
    StopWorkspaceRequests: StopWorkspaceRequestsSchema,
    StopWorkspacesRequest: StopWorkspacesRequestSchema,
    StopWorkspacesResult: StopWorkspacesResultSchema,
    WorkspaceId: WorkspaceIdSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.StopWorkspaces', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkspacesserviceStopworkspacesModel.StopWorkspacesHeaders,
    body: 'StopWorkspacesRequest',
    response: { 200: 'StopWorkspacesResult' },
    detail: {
      tags: [],
      description:
        '<p> Stops the specified WorkSpaces.</p> <p>You cannot stop a WorkSpace unless it has a running mode of <code>AutoStop</code> and a state of <code>AVAILABLE</code>, <code>IMPAIRED</code>, <code>UNHEALTHY</code>, or <code>ERROR</code>.</p>',
      operationId: 'StopWorkspaces',
    },
  })
