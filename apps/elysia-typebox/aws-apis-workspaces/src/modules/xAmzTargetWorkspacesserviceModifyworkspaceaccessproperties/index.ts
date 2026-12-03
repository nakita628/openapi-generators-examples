import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccessPropertyValueSchema,
  DirectoryIdSchema,
  ModifyWorkspaceAccessPropertiesRequestSchema,
  ModifyWorkspaceAccessPropertiesResultSchema,
  ResourceNotFoundExceptionSchema,
  WorkspaceAccessPropertiesSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceModifyworkspaceaccesspropertiesModel } from './model'

export const xAmzTargetWorkspacesserviceModifyworkspaceaccessproperties = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccessPropertyValue: AccessPropertyValueSchema,
    DirectoryId: DirectoryIdSchema,
    ModifyWorkspaceAccessPropertiesRequest: ModifyWorkspaceAccessPropertiesRequestSchema,
    ModifyWorkspaceAccessPropertiesResult: ModifyWorkspaceAccessPropertiesResultSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    WorkspaceAccessProperties: WorkspaceAccessPropertiesSchema,
  })
  .post(
    '/#X-Amz-Target=WorkspacesService.ModifyWorkspaceAccessProperties',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetWorkspacesserviceModifyworkspaceaccesspropertiesModel.ModifyWorkspaceAccessPropertiesHeaders,
      body: 'ModifyWorkspaceAccessPropertiesRequest',
      response: {
        200: 'ModifyWorkspaceAccessPropertiesResult',
        480: 'ResourceNotFoundException',
        481: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description:
          'Specifies which devices and operating systems users can use to access their WorkSpaces. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/update-directory-details.html#control-device-access"> Control Device Access</a>.',
        operationId: 'ModifyWorkspaceAccessProperties',
      },
    },
  )
