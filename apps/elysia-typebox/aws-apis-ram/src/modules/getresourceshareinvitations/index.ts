import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DateTimeSchema,
  GetResourceShareInvitationsResponseSchema,
  InvalidMaxResultsExceptionSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  MalformedArnExceptionSchema,
  ResourceShareAssociationSchema,
  ResourceShareAssociationListSchema,
  ResourceShareAssociationStatusSchema,
  ResourceShareAssociationTypeSchema,
  ResourceShareInvitationSchema,
  ResourceShareInvitationArnNotFoundExceptionSchema,
  ResourceShareInvitationListSchema,
  ResourceShareInvitationStatusSchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StringSchema,
  UnknownResourceExceptionSchema,
} from '../../components/schemas'
import { GetresourceshareinvitationsModel } from './model'

export const getresourceshareinvitations = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DateTime: DateTimeSchema,
    GetResourceShareInvitationsResponse: GetResourceShareInvitationsResponseSchema,
    InvalidMaxResultsException: InvalidMaxResultsExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MalformedArnException: MalformedArnExceptionSchema,
    ResourceShareAssociation: ResourceShareAssociationSchema,
    ResourceShareAssociationList: ResourceShareAssociationListSchema,
    ResourceShareAssociationStatus: ResourceShareAssociationStatusSchema,
    ResourceShareAssociationType: ResourceShareAssociationTypeSchema,
    ResourceShareInvitation: ResourceShareInvitationSchema,
    ResourceShareInvitationArnNotFoundException: ResourceShareInvitationArnNotFoundExceptionSchema,
    ResourceShareInvitationList: ResourceShareInvitationListSchema,
    ResourceShareInvitationStatus: ResourceShareInvitationStatusSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    String: StringSchema,
    UnknownResourceException: UnknownResourceExceptionSchema,
  })
  .post('/getresourceshareinvitations', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: GetresourceshareinvitationsModel.GetResourceShareInvitationsQuery,
    headers: GetresourceshareinvitationsModel.GetResourceShareInvitationsHeaders,
    body: GetresourceshareinvitationsModel.GetResourceShareInvitationsBody,
    response: {
      200: 'GetResourceShareInvitationsResponse',
      480: 'ResourceShareInvitationArnNotFoundException',
      481: 'InvalidMaxResultsException',
      482: 'MalformedArnException',
      483: 'UnknownResourceException',
      484: 'InvalidNextTokenException',
      485: 'InvalidParameterException',
      486: 'ServerInternalException',
      487: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves details about invitations that you have received for resource shares.',
      operationId: 'GetResourceShareInvitations',
    },
  })
