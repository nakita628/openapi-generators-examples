import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  CreateMemberResponseSchema,
  DeleteMemberResponseSchema,
  DisassociateMemberResponseSchema,
  GetMemberResponseSchema,
  InternalServerExceptionSchema,
  ListMembersResponseSchema,
  MemberSchema,
  RelationshipStatusSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  TagMapSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  ListOfMemberSchema,
  StringSchema,
  TimestampIso8601Schema,
} from '../../components/schemas'
import { MembersModel } from './model'

export const members = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    CreateMemberResponse: CreateMemberResponseSchema,
    DeleteMemberResponse: DeleteMemberResponseSchema,
    DisassociateMemberResponse: DisassociateMemberResponseSchema,
    GetMemberResponse: GetMemberResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListMembersResponse: ListMembersResponseSchema,
    Member: MemberSchema,
    RelationshipStatus: RelationshipStatusSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    TagMap: TagMapSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    ListOfMember: ListOfMemberSchema,
    String: StringSchema,
    TimestampIso8601: TimestampIso8601Schema,
  })
  .get('/members', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: MembersModel.ListMembersQuery,
    headers: MembersModel.ListMembersHeaders,
    response: {
      200: 'ListMembersResponse',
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
        'Retrieves information about the accounts that are associated with an Amazon Macie administrator account.',
      operationId: 'ListMembers',
    },
  })
  .post('/members', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: MembersModel.CreateMemberHeaders,
    body: MembersModel.CreateMemberBody,
    response: {
      200: 'CreateMemberResponse',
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
      description: 'Associates an account with an Amazon Macie administrator account.',
      operationId: 'CreateMember',
    },
  })
  .get('/members/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MembersModel.GetMemberParams,
    headers: MembersModel.GetMemberHeaders,
    response: {
      200: 'GetMemberResponse',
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
        "Retrieves information about an account that's associated with an Amazon Macie administrator account.",
      operationId: 'GetMember',
    },
  })
  .delete('/members/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MembersModel.DeleteMemberParams,
    headers: MembersModel.DeleteMemberHeaders,
    response: {
      200: 'DeleteMemberResponse',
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
        'Deletes the association between an Amazon Macie administrator account and an account.',
      operationId: 'DeleteMember',
    },
  })
  .post('/members/disassociate/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MembersModel.DisassociateMemberParams,
    headers: MembersModel.DisassociateMemberHeaders,
    response: {
      200: 'DisassociateMemberResponse',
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
      description: 'Disassociates an Amazon Macie administrator account from a member account.',
      operationId: 'DisassociateMember',
    },
  })
