import { Elysia } from 'elysia'
import {
  InvalidParameterValuesExceptionSchema,
  InvalidResourceStateExceptionSchema,
  ModifyWorkspaceStateRequestSchema,
  ModifyWorkspaceStateResultSchema,
  OperationNotSupportedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TargetWorkspaceStateSchema,
  WorkspaceIdSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceModifyworkspacestateModel } from './model'

export const xAmzTargetWorkspacesserviceModifyworkspacestate = new Elysia()
  .model({
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    InvalidResourceStateException: InvalidResourceStateExceptionSchema,
    ModifyWorkspaceStateRequest: ModifyWorkspaceStateRequestSchema,
    ModifyWorkspaceStateResult: ModifyWorkspaceStateResultSchema,
    OperationNotSupportedException: OperationNotSupportedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TargetWorkspaceState: TargetWorkspaceStateSchema,
    WorkspaceId: WorkspaceIdSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.ModifyWorkspaceState', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkspacesserviceModifyworkspacestateModel.ModifyWorkspaceStateHeaders,
    body: 'ModifyWorkspaceStateRequest',
    response: {
      200: 'ModifyWorkspaceStateResult',
      480: 'InvalidParameterValuesException',
      481: 'InvalidResourceStateException',
      482: 'ResourceNotFoundException',
      483: 'OperationNotSupportedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Sets the state of the specified WorkSpace.</p> <p>To maintain a WorkSpace without being interrupted, set the WorkSpace state to <code>ADMIN_MAINTENANCE</code>. WorkSpaces in this state do not respond to requests to reboot, stop, start, rebuild, or restore. An AutoStop WorkSpace in this state is not stopped. Users cannot log into a WorkSpace in the <code>ADMIN_MAINTENANCE</code> state.</p>',
      operationId: 'ModifyWorkspaceState',
    },
  })
