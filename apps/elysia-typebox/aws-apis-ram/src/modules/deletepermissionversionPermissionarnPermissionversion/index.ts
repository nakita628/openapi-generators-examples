import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DeletePermissionVersionResponseSchema,
  IdempotentParameterMismatchExceptionSchema,
  InvalidClientTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  MalformedArnExceptionSchema,
  OperationNotPermittedExceptionSchema,
  PermissionStatusSchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StringSchema,
  UnknownResourceExceptionSchema,
} from '../../components/schemas'
import { DeletepermissionversionPermissionarnPermissionversionModel } from './model'

export const deletepermissionversionPermissionarnPermissionversion = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DeletePermissionVersionResponse: DeletePermissionVersionResponseSchema,
    IdempotentParameterMismatchException: IdempotentParameterMismatchExceptionSchema,
    InvalidClientTokenException: InvalidClientTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MalformedArnException: MalformedArnExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    PermissionStatus: PermissionStatusSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    String: StringSchema,
    UnknownResourceException: UnknownResourceExceptionSchema,
  })
  .delete('/deletepermissionversion#permissionArn&permissionVersion', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DeletepermissionversionPermissionarnPermissionversionModel.DeletePermissionVersionQuery,
    headers:
      DeletepermissionversionPermissionarnPermissionversionModel.DeletePermissionVersionHeaders,
    response: {
      200: 'DeletePermissionVersionResponse',
      480: 'MalformedArnException',
      481: 'InvalidParameterException',
      482: 'ServerInternalException',
      483: 'ServiceUnavailableException',
      484: 'OperationNotPermittedException',
      485: 'UnknownResourceException',
      486: 'InvalidClientTokenException',
      487: 'IdempotentParameterMismatchException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes one version of a customer managed permission. The version you specify must not be attached to any resource share and must not be the default version for the permission.</p> <p>If a customer managed permission has the maximum of 5 versions, then you must delete at least one version before you can create another.</p>',
      operationId: 'DeletePermissionVersion',
    },
  })
