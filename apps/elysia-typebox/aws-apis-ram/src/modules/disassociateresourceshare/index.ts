import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DateTimeSchema,
  DisassociateResourceShareResponseSchema,
  IdempotentParameterMismatchExceptionSchema,
  InvalidClientTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidStateTransitionExceptionSchema,
  MalformedArnExceptionSchema,
  OperationNotPermittedExceptionSchema,
  ResourceShareAssociationSchema,
  ResourceShareAssociationListSchema,
  ResourceShareAssociationStatusSchema,
  ResourceShareAssociationTypeSchema,
  ResourceShareLimitExceededExceptionSchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StringSchema,
  UnknownResourceExceptionSchema,
} from '../../components/schemas'
import { DisassociateresourceshareModel } from './model'

export const disassociateresourceshare = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DateTime: DateTimeSchema,
    DisassociateResourceShareResponse: DisassociateResourceShareResponseSchema,
    IdempotentParameterMismatchException: IdempotentParameterMismatchExceptionSchema,
    InvalidClientTokenException: InvalidClientTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidStateTransitionException: InvalidStateTransitionExceptionSchema,
    MalformedArnException: MalformedArnExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    ResourceShareAssociation: ResourceShareAssociationSchema,
    ResourceShareAssociationList: ResourceShareAssociationListSchema,
    ResourceShareAssociationStatus: ResourceShareAssociationStatusSchema,
    ResourceShareAssociationType: ResourceShareAssociationTypeSchema,
    ResourceShareLimitExceededException: ResourceShareLimitExceededExceptionSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    String: StringSchema,
    UnknownResourceException: UnknownResourceExceptionSchema,
  })
  .post('/disassociateresourceshare', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DisassociateresourceshareModel.DisassociateResourceShareHeaders,
    body: DisassociateresourceshareModel.DisassociateResourceShareBody,
    response: {
      200: 'DisassociateResourceShareResponse',
      480: 'IdempotentParameterMismatchException',
      481: 'ResourceShareLimitExceededException',
      482: 'MalformedArnException',
      483: 'InvalidStateTransitionException',
      484: 'InvalidClientTokenException',
      485: 'InvalidParameterException',
      486: 'OperationNotPermittedException',
      487: 'ServerInternalException',
      488: 'ServiceUnavailableException',
      489: 'UnknownResourceException',
    },
    detail: {
      tags: [],
      description:
        'Removes the specified principals or resources from participating in the specified resource share.',
      operationId: 'DisassociateResourceShare',
    },
  })
