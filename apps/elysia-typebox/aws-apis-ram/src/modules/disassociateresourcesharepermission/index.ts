import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DisassociateResourceSharePermissionResponseSchema,
  InvalidClientTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidStateTransitionExceptionSchema,
  MalformedArnExceptionSchema,
  OperationNotPermittedExceptionSchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StringSchema,
  UnknownResourceExceptionSchema,
} from '../../components/schemas'
import { DisassociateresourcesharepermissionModel } from './model'

export const disassociateresourcesharepermission = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DisassociateResourceSharePermissionResponse: DisassociateResourceSharePermissionResponseSchema,
    InvalidClientTokenException: InvalidClientTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidStateTransitionException: InvalidStateTransitionExceptionSchema,
    MalformedArnException: MalformedArnExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    String: StringSchema,
    UnknownResourceException: UnknownResourceExceptionSchema,
  })
  .post('/disassociateresourcesharepermission', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DisassociateresourcesharepermissionModel.DisassociateResourceSharePermissionHeaders,
    body: DisassociateresourcesharepermissionModel.DisassociateResourceSharePermissionBody,
    response: {
      200: 'DisassociateResourceSharePermissionResponse',
      480: 'MalformedArnException',
      481: 'UnknownResourceException',
      482: 'InvalidParameterException',
      483: 'InvalidClientTokenException',
      484: 'ServerInternalException',
      485: 'ServiceUnavailableException',
      486: 'OperationNotPermittedException',
      487: 'InvalidStateTransitionException',
    },
    detail: {
      tags: [],
      description:
        'Removes a managed permission from a resource share. Permission changes take effect immediately. You can remove a managed permission from a resource share only if there are currently no resources of the relevant resource type currently attached to the resource share.',
      operationId: 'DisassociateResourceSharePermission',
    },
  })
