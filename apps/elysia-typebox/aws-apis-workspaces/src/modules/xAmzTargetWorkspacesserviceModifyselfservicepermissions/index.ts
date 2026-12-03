import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DirectoryIdSchema,
  InvalidParameterValuesExceptionSchema,
  ModifySelfservicePermissionsRequestSchema,
  ModifySelfservicePermissionsResultSchema,
  ReconnectEnumSchema,
  ResourceNotFoundExceptionSchema,
  SelfservicePermissionsSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceModifyselfservicepermissionsModel } from './model'

export const xAmzTargetWorkspacesserviceModifyselfservicepermissions = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DirectoryId: DirectoryIdSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    ModifySelfservicePermissionsRequest: ModifySelfservicePermissionsRequestSchema,
    ModifySelfservicePermissionsResult: ModifySelfservicePermissionsResultSchema,
    ReconnectEnum: ReconnectEnumSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SelfservicePermissions: SelfservicePermissionsSchema,
  })
  .post(
    '/#X-Amz-Target=WorkspacesService.ModifySelfservicePermissions',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetWorkspacesserviceModifyselfservicepermissionsModel.ModifySelfservicePermissionsHeaders,
      body: 'ModifySelfservicePermissionsRequest',
      response: {
        200: 'ModifySelfservicePermissionsResult',
        480: 'AccessDeniedException',
        481: 'InvalidParameterValuesException',
        482: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description:
          'Modifies the self-service WorkSpace management capabilities for your users. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/enable-user-self-service-workspace-management.html">Enable Self-Service WorkSpace Management Capabilities for Your Users</a>.',
        operationId: 'ModifySelfservicePermissions',
      },
    },
  )
