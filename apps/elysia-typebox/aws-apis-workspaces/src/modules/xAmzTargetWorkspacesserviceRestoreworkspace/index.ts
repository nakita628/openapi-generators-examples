import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  InvalidParameterValuesExceptionSchema,
  OperationNotSupportedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RestoreWorkspaceRequestSchema,
  RestoreWorkspaceResultSchema,
  WorkspaceIdSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceRestoreworkspaceModel } from './model'

export const xAmzTargetWorkspacesserviceRestoreworkspace = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    OperationNotSupportedException: OperationNotSupportedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RestoreWorkspaceRequest: RestoreWorkspaceRequestSchema,
    RestoreWorkspaceResult: RestoreWorkspaceResultSchema,
    WorkspaceId: WorkspaceIdSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.RestoreWorkspace', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkspacesserviceRestoreworkspaceModel.RestoreWorkspaceHeaders,
    body: 'RestoreWorkspaceRequest',
    response: {
      200: 'RestoreWorkspaceResult',
      480: 'InvalidParameterValuesException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
      483: 'OperationNotSupportedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Restores the specified WorkSpace to its last known healthy state.</p> <p>You cannot restore a WorkSpace unless its state is <code> AVAILABLE</code>, <code>ERROR</code>, <code>UNHEALTHY</code>, or <code>STOPPED</code>.</p> <p>Restoring a WorkSpace is a potentially destructive action that can result in the loss of data. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/restore-workspace.html">Restore a WorkSpace</a>.</p> <p>This operation is asynchronous and returns before the WorkSpace is completely restored.</p>',
      operationId: 'RestoreWorkspace',
    },
  })
