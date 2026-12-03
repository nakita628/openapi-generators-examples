import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ComputeSchema,
  InvalidParameterValuesExceptionSchema,
  InvalidResourceStateExceptionSchema,
  ModifyWorkspacePropertiesRequestSchema,
  ModifyWorkspacePropertiesResultSchema,
  OperationInProgressExceptionSchema,
  ProtocolSchema,
  ProtocolListSchema,
  ResourceNotFoundExceptionSchema,
  ResourceUnavailableExceptionSchema,
  RootVolumeSizeGibSchema,
  RunningModeSchema,
  RunningModeAutoStopTimeoutInMinutesSchema,
  UnsupportedWorkspaceConfigurationExceptionSchema,
  UserVolumeSizeGibSchema,
  WorkspaceIdSchema,
  WorkspacePropertiesSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceModifyworkspacepropertiesModel } from './model'

export const xAmzTargetWorkspacesserviceModifyworkspaceproperties = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Compute: ComputeSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    InvalidResourceStateException: InvalidResourceStateExceptionSchema,
    ModifyWorkspacePropertiesRequest: ModifyWorkspacePropertiesRequestSchema,
    ModifyWorkspacePropertiesResult: ModifyWorkspacePropertiesResultSchema,
    OperationInProgressException: OperationInProgressExceptionSchema,
    Protocol: ProtocolSchema,
    ProtocolList: ProtocolListSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceUnavailableException: ResourceUnavailableExceptionSchema,
    RootVolumeSizeGib: RootVolumeSizeGibSchema,
    RunningMode: RunningModeSchema,
    RunningModeAutoStopTimeoutInMinutes: RunningModeAutoStopTimeoutInMinutesSchema,
    UnsupportedWorkspaceConfigurationException: UnsupportedWorkspaceConfigurationExceptionSchema,
    UserVolumeSizeGib: UserVolumeSizeGibSchema,
    WorkspaceId: WorkspaceIdSchema,
    WorkspaceProperties: WorkspacePropertiesSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.ModifyWorkspaceProperties', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetWorkspacesserviceModifyworkspacepropertiesModel.ModifyWorkspacePropertiesHeaders,
    body: 'ModifyWorkspacePropertiesRequest',
    response: {
      200: 'ModifyWorkspacePropertiesResult',
      480: 'InvalidParameterValuesException',
      481: 'InvalidResourceStateException',
      482: 'OperationInProgressException',
      483: 'UnsupportedWorkspaceConfigurationException',
      484: 'ResourceNotFoundException',
      485: 'AccessDeniedException',
      486: 'ResourceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        '<p>Modifies the specified WorkSpace properties. For important information about how to modify the size of the root and user volumes, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/modify-workspaces.html"> Modify a WorkSpace</a>. </p> <note> <p>The <code>MANUAL</code> running mode value is only supported by Amazon WorkSpaces Core. Contact your account team to be allow-listed to use this value. For more information, see <a href="http://aws.amazon.com/workspaces/core/">Amazon WorkSpaces Core</a>.</p> </note>',
      operationId: 'ModifyWorkspaceProperties',
    },
  })
