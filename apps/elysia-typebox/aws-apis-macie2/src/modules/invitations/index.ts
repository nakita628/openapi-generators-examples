import { Elysia } from 'elysia'
import {
  AcceptInvitationResponseSchema,
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  CreateInvitationsResponseSchema,
  DeclineInvitationsResponseSchema,
  DeleteInvitationsResponseSchema,
  ErrorCodeSchema,
  GetInvitationsCountResponseSchema,
  InternalServerExceptionSchema,
  InvitationSchema,
  ListInvitationsResponseSchema,
  RelationshipStatusSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ThrottlingExceptionSchema,
  UnprocessedAccountSchema,
  ValidationExceptionSchema,
  ListOfInvitationSchema,
  ListOfUnprocessedAccountSchema,
  LongSchema,
  StringSchema,
  TimestampIso8601Schema,
} from '../../components/schemas'
import { InvitationsModel } from './model'

export const invitations = new Elysia()
  .model({
    AcceptInvitationResponse: AcceptInvitationResponseSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    CreateInvitationsResponse: CreateInvitationsResponseSchema,
    DeclineInvitationsResponse: DeclineInvitationsResponseSchema,
    DeleteInvitationsResponse: DeleteInvitationsResponseSchema,
    ErrorCode: ErrorCodeSchema,
    GetInvitationsCountResponse: GetInvitationsCountResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    Invitation: InvitationSchema,
    ListInvitationsResponse: ListInvitationsResponseSchema,
    RelationshipStatus: RelationshipStatusSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UnprocessedAccount: UnprocessedAccountSchema,
    ValidationException: ValidationExceptionSchema,
    ListOfInvitation: ListOfInvitationSchema,
    ListOfUnprocessedAccount: ListOfUnprocessedAccountSchema,
    Long: LongSchema,
    String: StringSchema,
    TimestampIso8601: TimestampIso8601Schema,
  })
  .post('/invitations/accept', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: InvitationsModel.AcceptInvitationHeaders,
    body: InvitationsModel.AcceptInvitationBody,
    response: {
      200: 'AcceptInvitationResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'ServiceQuotaExceededException',
      483: 'AccessDeniedException',
      484: 'ResourceNotFoundException',
      485: 'ThrottlingException',
      486: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        'Accepts an Amazon Macie membership invitation that was received from a specific account.',
      operationId: 'AcceptInvitation',
    },
  })
  .get('/invitations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: InvitationsModel.ListInvitationsQuery,
    headers: InvitationsModel.ListInvitationsHeaders,
    response: {
      200: 'ListInvitationsResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'ServiceQuotaExceededException',
      483: 'AccessDeniedException',
      484: 'ResourceNotFoundException',
      485: 'ThrottlingException',
      486: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves information about the Amazon Macie membership invitations that were received by an account.',
      operationId: 'ListInvitations',
    },
  })
  .post('/invitations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: InvitationsModel.CreateInvitationsHeaders,
    body: InvitationsModel.CreateInvitationsBody,
    response: {
      200: 'CreateInvitationsResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'ServiceQuotaExceededException',
      483: 'AccessDeniedException',
      484: 'ResourceNotFoundException',
      485: 'ThrottlingException',
      486: 'ConflictException',
    },
    detail: {
      tags: [],
      description: 'Sends an Amazon Macie membership invitation to one or more accounts.',
      operationId: 'CreateInvitations',
    },
  })
  .post('/invitations/decline', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: InvitationsModel.DeclineInvitationsHeaders,
    body: InvitationsModel.DeclineInvitationsBody,
    response: {
      200: 'DeclineInvitationsResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'ServiceQuotaExceededException',
      483: 'AccessDeniedException',
      484: 'ResourceNotFoundException',
      485: 'ThrottlingException',
      486: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        'Declines Amazon Macie membership invitations that were received from specific accounts.',
      operationId: 'DeclineInvitations',
    },
  })
  .post('/invitations/delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: InvitationsModel.DeleteInvitationsHeaders,
    body: InvitationsModel.DeleteInvitationsBody,
    response: {
      200: 'DeleteInvitationsResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'ServiceQuotaExceededException',
      483: 'AccessDeniedException',
      484: 'ResourceNotFoundException',
      485: 'ThrottlingException',
      486: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        'Deletes Amazon Macie membership invitations that were received from specific accounts.',
      operationId: 'DeleteInvitations',
    },
  })
  .get('/invitations/count', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: InvitationsModel.GetInvitationsCountHeaders,
    response: {
      200: 'GetInvitationsCountResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'ServiceQuotaExceededException',
      483: 'AccessDeniedException',
      484: 'ResourceNotFoundException',
      485: 'ThrottlingException',
      486: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves the count of Amazon Macie membership invitations that were received by an account.',
      operationId: 'GetInvitationsCount',
    },
  })
