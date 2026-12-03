import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AmazonUuidSchema,
  DeleteConnectClientAddInRequestSchema,
  DeleteConnectClientAddInResultSchema,
  DirectoryIdSchema,
  InvalidParameterValuesExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceDeleteconnectclientaddinModel } from './model'

export const xAmzTargetWorkspacesserviceDeleteconnectclientaddin = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AmazonUuid: AmazonUuidSchema,
    DeleteConnectClientAddInRequest: DeleteConnectClientAddInRequestSchema,
    DeleteConnectClientAddInResult: DeleteConnectClientAddInResultSchema,
    DirectoryId: DirectoryIdSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.DeleteConnectClientAddIn', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetWorkspacesserviceDeleteconnectclientaddinModel.DeleteConnectClientAddInHeaders,
    body: 'DeleteConnectClientAddInRequest',
    response: {
      200: 'DeleteConnectClientAddInResult',
      480: 'InvalidParameterValuesException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a client-add-in for Amazon Connect that is configured within a directory.',
      operationId: 'DeleteConnectClientAddIn',
    },
  })
