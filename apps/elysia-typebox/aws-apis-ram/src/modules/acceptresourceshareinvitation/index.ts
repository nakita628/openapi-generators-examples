import { Elysia } from 'elysia'
import {
  AcceptResourceShareInvitationResponseSchema,
  BooleanSchema,
  DateTimeSchema,
  IdempotentParameterMismatchExceptionSchema,
  InvalidClientTokenExceptionSchema,
  MalformedArnExceptionSchema,
  OperationNotPermittedExceptionSchema,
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
import { AcceptresourceshareinvitationModel } from './model'

export const acceptresourceshareinvitation = new Elysia()
  .model({
    AcceptResourceShareInvitationResponse: AcceptResourceShareInvitationResponseSchema,
    Boolean: BooleanSchema,
    DateTime: DateTimeSchema,
    IdempotentParameterMismatchException: IdempotentParameterMismatchExceptionSchema,
    InvalidClientTokenException: InvalidClientTokenExceptionSchema,
    MalformedArnException: MalformedArnExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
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
  .post('/acceptresourceshareinvitation', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AcceptresourceshareinvitationModel.AcceptResourceShareInvitationHeaders,
    body: AcceptresourceshareinvitationModel.AcceptResourceShareInvitationBody,
    response: {
      200: 'AcceptResourceShareInvitationResponse',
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
        'Accepts an invitation to a resource share from another Amazon Web Services account. After you accept the invitation, the resources included in the resource share are available to interact with in the relevant Amazon Web Services Management Consoles and tools.',
      operationId: 'AcceptResourceShareInvitation',
    },
  })
