import { Elysia } from 'elysia'
import {
  DateTimeSchema,
  IdempotentParameterMismatchExceptionSchema,
  InvalidClientTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  MalformedArnExceptionSchema,
  OperationNotPermittedExceptionSchema,
  ReplacePermissionAssociationsResponseSchema,
  ReplacePermissionAssociationsWorkSchema,
  ReplacePermissionAssociationsWorkStatusSchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StringSchema,
  UnknownResourceExceptionSchema,
} from '../../components/schemas'
import { ReplacepermissionassociationsModel } from './model'

export const replacepermissionassociations = new Elysia()
  .model({
    DateTime: DateTimeSchema,
    IdempotentParameterMismatchException: IdempotentParameterMismatchExceptionSchema,
    InvalidClientTokenException: InvalidClientTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MalformedArnException: MalformedArnExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    ReplacePermissionAssociationsResponse: ReplacePermissionAssociationsResponseSchema,
    ReplacePermissionAssociationsWork: ReplacePermissionAssociationsWorkSchema,
    ReplacePermissionAssociationsWorkStatus: ReplacePermissionAssociationsWorkStatusSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    String: StringSchema,
    UnknownResourceException: UnknownResourceExceptionSchema,
  })
  .post('/replacepermissionassociations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ReplacepermissionassociationsModel.ReplacePermissionAssociationsHeaders,
    body: ReplacepermissionassociationsModel.ReplacePermissionAssociationsBody,
    response: {
      200: 'ReplacePermissionAssociationsResponse',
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
        '<p>Updates all resource shares that use a managed permission to a different managed permission. This operation always applies the default version of the target managed permission. You can optionally specify that the update applies to only resource shares that currently use a specified version. This enables you to update to the latest version, without changing the which managed permission is used.</p> <p>You can use this operation to update all of your resource shares to use the current default version of the permission by specifying the same value for the <code>fromPermissionArn</code> and <code>toPermissionArn</code> parameters.</p> <p>You can use the optional <code>fromPermissionVersion</code> parameter to update only those resources that use a specified version of the managed permission to the new managed permission.</p> <important> <p>To successfully perform this operation, you must have permission to update the resource-based policy on all affected resource types.</p> </important>',
      operationId: 'ReplacePermissionAssociations',
    },
  })
