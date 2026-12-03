import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnStringSchema,
  DescriptionStringSchema,
  FrameworkSchema,
  FrameworkVersionStringSchema,
  IllegalActionExceptionSchema,
  InternalServiceErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  InvitationSchema,
  InvitationListSchema,
  InvitationStatusSchema,
  ListInvitationsOutputSchema,
  NameStringSchema,
  NetworkStatusSchema,
  NetworkSummarySchema,
  PaginationTokenSchema,
  RejectInvitationOutputSchema,
  ResourceIdStringSchema,
  ResourceLimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { InvitationsModel } from './model'

export const invitations = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ArnString: ArnStringSchema,
    DescriptionString: DescriptionStringSchema,
    Framework: FrameworkSchema,
    FrameworkVersionString: FrameworkVersionStringSchema,
    IllegalActionException: IllegalActionExceptionSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    Invitation: InvitationSchema,
    InvitationList: InvitationListSchema,
    InvitationStatus: InvitationStatusSchema,
    ListInvitationsOutput: ListInvitationsOutputSchema,
    NameString: NameStringSchema,
    NetworkStatus: NetworkStatusSchema,
    NetworkSummary: NetworkSummarySchema,
    PaginationToken: PaginationTokenSchema,
    RejectInvitationOutput: RejectInvitationOutputSchema,
    ResourceIdString: ResourceIdStringSchema,
    ResourceLimitExceededException: ResourceLimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .get('/invitations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: InvitationsModel.ListInvitationsQuery,
    headers: InvitationsModel.ListInvitationsHeaders,
    response: {
      200: 'ListInvitationsOutput',
      480: 'InvalidRequestException',
      481: 'AccessDeniedException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'ResourceLimitExceededException',
      485: 'InternalServiceErrorException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of all invitations for the current Amazon Web Services account.</p> <p>Applies only to Hyperledger Fabric.</p>',
      operationId: 'ListInvitations',
    },
  })
  .delete('/invitations/:invitationId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: InvitationsModel.RejectInvitationParams,
    headers: InvitationsModel.RejectInvitationHeaders,
    response: {
      200: 'RejectInvitationOutput',
      480: 'InvalidRequestException',
      481: 'IllegalActionException',
      482: 'AccessDeniedException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
      485: 'InternalServiceErrorException',
    },
    detail: {
      tags: [],
      description:
        '<p>Rejects an invitation to join a network. This action can be called by a principal in an Amazon Web Services account that has received an invitation to create a member and join a network.</p> <p>Applies only to Hyperledger Fabric.</p>',
      operationId: 'RejectInvitation',
    },
  })
