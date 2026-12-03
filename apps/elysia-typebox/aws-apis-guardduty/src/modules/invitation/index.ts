import { Elysia } from 'elysia'
import {
  AccountIdSchema,
  BadRequestExceptionSchema,
  DeclineInvitationsResponseSchema,
  DeleteInvitationsResponseSchema,
  GetInvitationsCountResponseSchema,
  IntegerSchema,
  InternalServerErrorExceptionSchema,
  InvitationSchema,
  InvitationsSchema,
  ListInvitationsResponseSchema,
  StringSchema,
  UnprocessedAccountSchema,
  UnprocessedAccountsSchema,
} from '../../components/schemas'
import { InvitationModel } from './model'

export const invitation = new Elysia()
  .model({
    AccountId: AccountIdSchema,
    BadRequestException: BadRequestExceptionSchema,
    DeclineInvitationsResponse: DeclineInvitationsResponseSchema,
    DeleteInvitationsResponse: DeleteInvitationsResponseSchema,
    GetInvitationsCountResponse: GetInvitationsCountResponseSchema,
    Integer: IntegerSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    Invitation: InvitationSchema,
    Invitations: InvitationsSchema,
    ListInvitationsResponse: ListInvitationsResponseSchema,
    String: StringSchema,
    UnprocessedAccount: UnprocessedAccountSchema,
    UnprocessedAccounts: UnprocessedAccountsSchema,
  })
  .post('/invitation/decline', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: InvitationModel.DeclineInvitationsHeaders,
    body: InvitationModel.DeclineInvitationsBody,
    response: {
      200: 'DeclineInvitationsResponse',
      480: 'BadRequestException',
      481: 'InternalServerErrorException',
    },
    detail: {
      tags: [],
      description:
        'Declines invitations sent to the current member account by Amazon Web Services accounts specified by their account IDs.',
      operationId: 'DeclineInvitations',
    },
  })
  .post('/invitation/delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: InvitationModel.DeleteInvitationsHeaders,
    body: InvitationModel.DeleteInvitationsBody,
    response: {
      200: 'DeleteInvitationsResponse',
      480: 'BadRequestException',
      481: 'InternalServerErrorException',
    },
    detail: {
      tags: [],
      description:
        'Deletes invitations sent to the current member account by Amazon Web Services accounts specified by their account IDs.',
      operationId: 'DeleteInvitations',
    },
  })
  .get('/invitation/count', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: InvitationModel.GetInvitationsCountHeaders,
    response: {
      200: 'GetInvitationsCountResponse',
      480: 'BadRequestException',
      481: 'InternalServerErrorException',
    },
    detail: {
      tags: [],
      description:
        'Returns the count of all GuardDuty membership invitations that were sent to the current member account except the currently accepted invitation.',
      operationId: 'GetInvitationsCount',
    },
  })
  .get('/invitation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: InvitationModel.ListInvitationsQuery,
    headers: InvitationModel.ListInvitationsHeaders,
    response: {
      200: 'ListInvitationsResponse',
      480: 'BadRequestException',
      481: 'InternalServerErrorException',
    },
    detail: {
      tags: [],
      description:
        'Lists all GuardDuty membership invitations that were sent to the current Amazon Web Services account.',
      operationId: 'ListInvitations',
    },
  })
