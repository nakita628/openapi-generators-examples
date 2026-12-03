import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AddInNameSchema,
  AddInUrlSchema,
  AmazonUuidSchema,
  DirectoryIdSchema,
  InvalidParameterValuesExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UpdateConnectClientAddInRequestSchema,
  UpdateConnectClientAddInResultSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceUpdateconnectclientaddinModel } from './model'

export const xAmzTargetWorkspacesserviceUpdateconnectclientaddin = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AddInName: AddInNameSchema,
    AddInUrl: AddInUrlSchema,
    AmazonUuid: AmazonUuidSchema,
    DirectoryId: DirectoryIdSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UpdateConnectClientAddInRequest: UpdateConnectClientAddInRequestSchema,
    UpdateConnectClientAddInResult: UpdateConnectClientAddInResultSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.UpdateConnectClientAddIn', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetWorkspacesserviceUpdateconnectclientaddinModel.UpdateConnectClientAddInHeaders,
    body: 'UpdateConnectClientAddInRequest',
    response: {
      200: 'UpdateConnectClientAddInResult',
      480: 'InvalidParameterValuesException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Updates a Amazon Connect client add-in. Use this action to update the name and endpoint URL of a Amazon Connect client add-in.',
      operationId: 'UpdateConnectClientAddIn',
    },
  })
