import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ApiAccessSchema,
  EmailSchema,
  FirstNameSchema,
  InternalServerExceptionSchema,
  LastNameSchema,
  ListUsersResponseSchema,
  PaginationTokenSchema,
  RoleArnSchema,
  ThrottlingExceptionSchema,
  TimestampEpochSchema,
  UserSchema,
  UserIdSchema,
  UserListSchema,
  UserStatusSchema,
  UserTypeSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { UserMaxresultsModel } from './model'

export const userMaxresults = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ApiAccess: ApiAccessSchema,
    Email: EmailSchema,
    FirstName: FirstNameSchema,
    InternalServerException: InternalServerExceptionSchema,
    LastName: LastNameSchema,
    ListUsersResponse: ListUsersResponseSchema,
    PaginationToken: PaginationTokenSchema,
    RoleArn: RoleArnSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    TimestampEpoch: TimestampEpochSchema,
    User: UserSchema,
    UserId: UserIdSchema,
    UserList: UserListSchema,
    UserStatus: UserStatusSchema,
    UserType: UserTypeSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/user#maxResults', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: UserMaxresultsModel.ListUsersQuery,
    headers: UserMaxresultsModel.ListUsersHeaders,
    response: {
      200: 'ListUsersResponse',
      480: 'InternalServerException',
      481: 'ValidationException',
      482: 'ThrottlingException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Lists all available user accounts in FinSpace.',
      operationId: 'ListUsers',
    },
  })
