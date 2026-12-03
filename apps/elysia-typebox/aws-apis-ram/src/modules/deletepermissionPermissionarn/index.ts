import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DeletePermissionResponseSchema,
  IdempotentParameterMismatchExceptionSchema,
  InvalidClientTokenExceptionSchema,
  MalformedArnExceptionSchema,
  OperationNotPermittedExceptionSchema,
  PermissionStatusSchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StringSchema,
  UnknownResourceExceptionSchema,
} from '../../components/schemas'
import { DeletepermissionPermissionarnModel } from './model'

export const deletepermissionPermissionarn = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DeletePermissionResponse: DeletePermissionResponseSchema,
    IdempotentParameterMismatchException: IdempotentParameterMismatchExceptionSchema,
    InvalidClientTokenException: InvalidClientTokenExceptionSchema,
    MalformedArnException: MalformedArnExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    PermissionStatus: PermissionStatusSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    String: StringSchema,
    UnknownResourceException: UnknownResourceExceptionSchema,
  })
  .delete('/deletepermission#permissionArn', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DeletepermissionPermissionarnModel.DeletePermissionQuery,
    headers: DeletepermissionPermissionarnModel.DeletePermissionHeaders,
    response: {
      200: 'DeletePermissionResponse',
      480: 'MalformedArnException',
      481: 'ServerInternalException',
      482: 'ServiceUnavailableException',
      483: 'OperationNotPermittedException',
      484: 'UnknownResourceException',
      485: 'InvalidClientTokenException',
      486: 'IdempotentParameterMismatchException',
    },
    detail: {
      tags: [],
      description:
        "Deletes the specified customer managed permission in the Amazon Web Services Region in which you call this operation. You can delete a customer managed permission only if it isn't attached to any resource share. The operation deletes all versions associated with the customer managed permission.",
      operationId: 'DeletePermission',
    },
  })
