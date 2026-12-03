import { Elysia } from 'elysia'
import {
  AccountIdSchema,
  DeclineInvitationsResponseSchema,
  DeleteInvitationsResponseSchema,
  GetInvitationsCountResponseSchema,
  IntegerSchema,
  InternalExceptionSchema,
  InvalidAccessExceptionSchema,
  InvalidInputExceptionSchema,
  InvitationSchema,
  InvitationListSchema,
  LimitExceededExceptionSchema,
  ListInvitationsResponseSchema,
  NonEmptyStringSchema,
  ResourceNotFoundExceptionSchema,
  ResultSchema,
  ResultListSchema,
  TimestampSchema,
} from '../../components/schemas'
import { InvitationsModel } from './model'

export const invitations = new Elysia()
  .model({
    AccountId: AccountIdSchema,
    DeclineInvitationsResponse: DeclineInvitationsResponseSchema,
    DeleteInvitationsResponse: DeleteInvitationsResponseSchema,
    GetInvitationsCountResponse: GetInvitationsCountResponseSchema,
    Integer: IntegerSchema,
    InternalException: InternalExceptionSchema,
    InvalidAccessException: InvalidAccessExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    Invitation: InvitationSchema,
    InvitationList: InvitationListSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListInvitationsResponse: ListInvitationsResponseSchema,
    NonEmptyString: NonEmptyStringSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Result: ResultSchema,
    ResultList: ResultListSchema,
    Timestamp: TimestampSchema,
  })
  .post('/invitations/decline', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: InvitationsModel.DeclineInvitationsHeaders,
    body: InvitationsModel.DeclineInvitationsBody,
    response: {
      200: 'DeclineInvitationsResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'InvalidAccessException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        "<p>Declines invitations to become a member account.</p> <p>A prospective member account uses this operation to decline an invitation to become a member.</p> <p>This operation is only called by member accounts that aren't part of an organization. Organization accounts don't receive invitations.</p>",
      operationId: 'DeclineInvitations',
    },
  })
  .post('/invitations/delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: InvitationsModel.DeleteInvitationsHeaders,
    body: InvitationsModel.DeleteInvitationsBody,
    response: {
      200: 'DeleteInvitationsResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'LimitExceededException',
      483: 'ResourceNotFoundException',
      484: 'InvalidAccessException',
    },
    detail: {
      tags: [],
      description:
        "<p>Deletes invitations received by the Amazon Web Services account to become a member account.</p> <p>A Security Hub administrator account can use this operation to delete invitations sent to one or more member accounts.</p> <p>This operation is only used to delete invitations that are sent to member accounts that aren't part of an organization. Organization accounts don't receive invitations.</p>",
      operationId: 'DeleteInvitations',
    },
  })
  .get('/invitations/count', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: InvitationsModel.GetInvitationsCountHeaders,
    response: {
      200: 'GetInvitationsCountResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'InvalidAccessException',
      483: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        'Returns the count of all Security Hub membership invitations that were sent to the current member account, not including the currently accepted invitation. ',
      operationId: 'GetInvitationsCount',
    },
  })
  .get('/invitations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: InvitationsModel.ListInvitationsQuery,
    headers: InvitationsModel.ListInvitationsHeaders,
    response: {
      200: 'ListInvitationsResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'InvalidAccessException',
      483: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists all Security Hub membership invitations that were sent to the current Amazon Web Services account.</p> <p>This operation is only used by accounts that are managed by invitation. Accounts that are managed using the integration with Organizations do not receive invitations.</p>',
      operationId: 'ListInvitations',
    },
  })
