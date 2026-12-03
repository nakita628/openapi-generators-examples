import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BooleanObjectSchema,
  DefaultOuSchema,
  DirectoryIdSchema,
  InvalidParameterValuesExceptionSchema,
  ModifyWorkspaceCreationPropertiesRequestSchema,
  ModifyWorkspaceCreationPropertiesResultSchema,
  OperationNotSupportedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SecurityGroupIdSchema,
  WorkspaceCreationPropertiesSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceModifyworkspacecreationpropertiesModel } from './model'

export const xAmzTargetWorkspacesserviceModifyworkspacecreationproperties = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    BooleanObject: BooleanObjectSchema,
    DefaultOu: DefaultOuSchema,
    DirectoryId: DirectoryIdSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    ModifyWorkspaceCreationPropertiesRequest: ModifyWorkspaceCreationPropertiesRequestSchema,
    ModifyWorkspaceCreationPropertiesResult: ModifyWorkspaceCreationPropertiesResultSchema,
    OperationNotSupportedException: OperationNotSupportedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SecurityGroupId: SecurityGroupIdSchema,
    WorkspaceCreationProperties: WorkspaceCreationPropertiesSchema,
  })
  .post(
    '/#X-Amz-Target=WorkspacesService.ModifyWorkspaceCreationProperties',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetWorkspacesserviceModifyworkspacecreationpropertiesModel.ModifyWorkspaceCreationPropertiesHeaders,
      body: 'ModifyWorkspaceCreationPropertiesRequest',
      response: {
        200: 'ModifyWorkspaceCreationPropertiesResult',
        480: 'AccessDeniedException',
        481: 'InvalidParameterValuesException',
        482: 'ResourceNotFoundException',
        483: 'OperationNotSupportedException',
      },
      detail: {
        tags: [],
        description: 'Modify the default properties used to create WorkSpaces.',
        operationId: 'ModifyWorkspaceCreationProperties',
      },
    },
  )
