import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DateTimeSchema,
  IdempotentParameterMismatchExceptionSchema,
  InvalidClientTokenExceptionSchema,
  MalformedArnExceptionSchema,
  OperationNotPermittedExceptionSchema,
  RejectResourceShareInvitationResponseSchema,
  ResourceShareAssociationSchema,
  ResourceShareAssociationListSchema,
  ResourceShareAssociationStatusSchema,
  ResourceShareAssociationTypeSchema,
  ResourceShareInvitationSchema,
  ResourceShareInvitationAlreadyAcceptedExceptionSchema,
  ResourceShareInvitationAlreadyRejectedExceptionSchema,
  ResourceShareInvitationArnNotFoundExceptionSchema,
  ResourceShareInvitationExpiredExceptionSchema,
  ResourceShareInvitationStatusSchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { RejectresourceshareinvitationModel } from './model'

export const rejectresourceshareinvitation = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DateTime: DateTimeSchema,
    IdempotentParameterMismatchException: IdempotentParameterMismatchExceptionSchema,
    InvalidClientTokenException: InvalidClientTokenExceptionSchema,
    MalformedArnException: MalformedArnExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    RejectResourceShareInvitationResponse: RejectResourceShareInvitationResponseSchema,
    ResourceShareAssociation: ResourceShareAssociationSchema,
    ResourceShareAssociationList: ResourceShareAssociationListSchema,
    ResourceShareAssociationStatus: ResourceShareAssociationStatusSchema,
    ResourceShareAssociationType: ResourceShareAssociationTypeSchema,
    ResourceShareInvitation: ResourceShareInvitationSchema,
    ResourceShareInvitationAlreadyAcceptedException:
      ResourceShareInvitationAlreadyAcceptedExceptionSchema,
    ResourceShareInvitationAlreadyRejectedException:
      ResourceShareInvitationAlreadyRejectedExceptionSchema,
    ResourceShareInvitationArnNotFoundException: ResourceShareInvitationArnNotFoundExceptionSchema,
    ResourceShareInvitationExpiredException: ResourceShareInvitationExpiredExceptionSchema,
    ResourceShareInvitationStatus: ResourceShareInvitationStatusSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    String: StringSchema,
  })
  .post('/rejectresourceshareinvitation', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RejectresourceshareinvitationModel.RejectResourceShareInvitationHeaders,
    body: RejectresourceshareinvitationModel.RejectResourceShareInvitationBody,
    response: {
      200: 'RejectResourceShareInvitationResponse',
      480: 'MalformedArnException',
      481: 'OperationNotPermittedException',
      482: 'ResourceShareInvitationArnNotFoundException',
      483: 'ResourceShareInvitationAlreadyAcceptedException',
      484: 'ResourceShareInvitationAlreadyRejectedException',
      485: 'ResourceShareInvitationExpiredException',
      486: 'ServerInternalException',
      487: 'ServiceUnavailableException',
      488: 'InvalidClientTokenException',
      489: 'IdempotentParameterMismatchException',
    },
    detail: {
      tags: [],
      description:
        'Rejects an invitation to a resource share from another Amazon Web Services account.',
      operationId: 'RejectResourceShareInvitation',
    },
  })
