import { Elysia } from 'elysia'
import {
  DescriptionSchema,
  ErrorTypeSchema,
  FailedStartWorkspaceRequestsSchema,
  FailedWorkspaceChangeRequestSchema,
  StartRequestSchema,
  StartWorkspaceRequestsSchema,
  StartWorkspacesRequestSchema,
  StartWorkspacesResultSchema,
  WorkspaceIdSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceStartworkspacesModel } from './model'

export const xAmzTargetWorkspacesserviceStartworkspaces = new Elysia()
  .model({
    Description: DescriptionSchema,
    ErrorType: ErrorTypeSchema,
    FailedStartWorkspaceRequests: FailedStartWorkspaceRequestsSchema,
    FailedWorkspaceChangeRequest: FailedWorkspaceChangeRequestSchema,
    StartRequest: StartRequestSchema,
    StartWorkspaceRequests: StartWorkspaceRequestsSchema,
    StartWorkspacesRequest: StartWorkspacesRequestSchema,
    StartWorkspacesResult: StartWorkspacesResultSchema,
    WorkspaceId: WorkspaceIdSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.StartWorkspaces', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkspacesserviceStartworkspacesModel.StartWorkspacesHeaders,
    body: 'StartWorkspacesRequest',
    response: { 200: 'StartWorkspacesResult' },
    detail: {
      tags: [],
      description:
        '<p>Starts the specified WorkSpaces.</p> <p>You cannot start a WorkSpace unless it has a running mode of <code>AutoStop</code> and a state of <code>STOPPED</code>.</p>',
      operationId: 'StartWorkspaces',
    },
  })
