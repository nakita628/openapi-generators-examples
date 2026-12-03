import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BooleanObjectSchema,
  DirectoryIdSchema,
  InvalidParameterValuesExceptionSchema,
  InvalidResourceStateExceptionSchema,
  OperationNotSupportedExceptionSchema,
  RegisterWorkspaceDirectoryRequestSchema,
  RegisterWorkspaceDirectoryResultSchema,
  ResourceLimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SubnetIdSchema,
  SubnetIdsSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  TenancySchema,
  UnsupportedNetworkConfigurationExceptionSchema,
  WorkspacesDefaultRoleNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceRegisterworkspacedirectoryModel } from './model'

export const xAmzTargetWorkspacesserviceRegisterworkspacedirectory = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    BooleanObject: BooleanObjectSchema,
    DirectoryId: DirectoryIdSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    InvalidResourceStateException: InvalidResourceStateExceptionSchema,
    OperationNotSupportedException: OperationNotSupportedExceptionSchema,
    RegisterWorkspaceDirectoryRequest: RegisterWorkspaceDirectoryRequestSchema,
    RegisterWorkspaceDirectoryResult: RegisterWorkspaceDirectoryResultSchema,
    ResourceLimitExceededException: ResourceLimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SubnetId: SubnetIdSchema,
    SubnetIds: SubnetIdsSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    Tenancy: TenancySchema,
    UnsupportedNetworkConfigurationException: UnsupportedNetworkConfigurationExceptionSchema,
    WorkspacesDefaultRoleNotFoundException: WorkspacesDefaultRoleNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.RegisterWorkspaceDirectory', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetWorkspacesserviceRegisterworkspacedirectoryModel.RegisterWorkspaceDirectoryHeaders,
    body: 'RegisterWorkspaceDirectoryRequest',
    response: {
      200: 'RegisterWorkspaceDirectoryResult',
      480: 'InvalidParameterValuesException',
      481: 'ResourceNotFoundException',
      482: 'ResourceLimitExceededException',
      483: 'AccessDeniedException',
      484: 'WorkspacesDefaultRoleNotFoundException',
      485: 'InvalidResourceStateException',
      486: 'UnsupportedNetworkConfigurationException',
      487: 'OperationNotSupportedException',
    },
    detail: {
      tags: [],
      description:
        'Registers the specified directory. This operation is asynchronous and returns before the WorkSpace directory is registered. If this is the first time you are registering a directory, you will need to create the workspaces_DefaultRole role before you can register a directory. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/workspaces-access-control.html#create-default-role"> Creating the workspaces_DefaultRole Role</a>.',
      operationId: 'RegisterWorkspaceDirectory',
    },
  })
