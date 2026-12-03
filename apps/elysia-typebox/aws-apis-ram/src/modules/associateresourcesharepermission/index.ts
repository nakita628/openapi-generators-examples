import { Elysia } from 'elysia'
import {
  AssociateResourceSharePermissionResponseSchema,
  BooleanSchema,
  InvalidClientTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  MalformedArnExceptionSchema,
  OperationNotPermittedExceptionSchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StringSchema,
  UnknownResourceExceptionSchema,
} from '../../components/schemas'
import { AssociateresourcesharepermissionModel } from './model'

export const associateresourcesharepermission = new Elysia()
  .model({
    AssociateResourceSharePermissionResponse: AssociateResourceSharePermissionResponseSchema,
    Boolean: BooleanSchema,
    InvalidClientTokenException: InvalidClientTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MalformedArnException: MalformedArnExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    String: StringSchema,
    UnknownResourceException: UnknownResourceExceptionSchema,
  })
  .post('/associateresourcesharepermission', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AssociateresourcesharepermissionModel.AssociateResourceSharePermissionHeaders,
    body: AssociateresourcesharepermissionModel.AssociateResourceSharePermissionBody,
    response: {
      200: 'AssociateResourceSharePermissionResponse',
      480: 'MalformedArnException',
      481: 'UnknownResourceException',
      482: 'InvalidParameterException',
      483: 'InvalidClientTokenException',
      484: 'ServerInternalException',
      485: 'ServiceUnavailableException',
      486: 'OperationNotPermittedException',
    },
    detail: {
      tags: [],
      description:
        'Adds or replaces the RAM permission for a resource type included in a resource share. You can have exactly one permission associated with each resource type in the resource share. You can add a new RAM permission only if there are currently no resources of that resource type currently in the resource share.',
      operationId: 'AssociateResourceSharePermission',
    },
  })
