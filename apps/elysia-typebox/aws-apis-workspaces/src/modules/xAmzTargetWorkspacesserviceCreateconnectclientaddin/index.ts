import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AddInNameSchema,
  AddInUrlSchema,
  AmazonUuidSchema,
  CreateConnectClientAddInRequestSchema,
  CreateConnectClientAddInResultSchema,
  DirectoryIdSchema,
  InvalidParameterValuesExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceCreationFailedExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceCreateconnectclientaddinModel } from './model'

export const xAmzTargetWorkspacesserviceCreateconnectclientaddin = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AddInName: AddInNameSchema,
    AddInUrl: AddInUrlSchema,
    AmazonUuid: AmazonUuidSchema,
    CreateConnectClientAddInRequest: CreateConnectClientAddInRequestSchema,
    CreateConnectClientAddInResult: CreateConnectClientAddInResultSchema,
    DirectoryId: DirectoryIdSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceCreationFailedException: ResourceCreationFailedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.CreateConnectClientAddIn', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetWorkspacesserviceCreateconnectclientaddinModel.CreateConnectClientAddInHeaders,
    body: 'CreateConnectClientAddInRequest',
    response: {
      200: 'CreateConnectClientAddInResult',
      480: 'InvalidParameterValuesException',
      481: 'ResourceNotFoundException',
      482: 'ResourceCreationFailedException',
      483: 'ResourceAlreadyExistsException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a client-add-in for Amazon Connect within a directory. You can create only one Amazon Connect client add-in within a directory.</p> <p>This client add-in allows WorkSpaces users to seamlessly connect to Amazon Connect.</p>',
      operationId: 'CreateConnectClientAddIn',
    },
  })
