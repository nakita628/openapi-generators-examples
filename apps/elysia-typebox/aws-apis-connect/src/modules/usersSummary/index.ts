import { Elysia } from 'elysia'
import {
  ARNSchema,
  AgentUsernameSchema,
  InternalServiceExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  ListUsersResponseSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  UserIdSchema,
  UserSummarySchema,
  UserSummaryListSchema,
} from '../../components/schemas'
import { UsersSummaryModel } from './model'

export const usersSummary = new Elysia()
  .model({
    ARN: ARNSchema,
    AgentUsername: AgentUsernameSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListUsersResponse: ListUsersResponseSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UserId: UserIdSchema,
    UserSummary: UserSummarySchema,
    UserSummaryList: UserSummaryListSchema,
  })
  .get('/users-summary/:InstanceId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: UsersSummaryModel.ListUsersParams,
    query: UsersSummaryModel.ListUsersQuery,
    headers: UsersSummaryModel.ListUsersHeaders,
    response: {
      200: 'ListUsersResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        'Provides summary information about the users for the specified Amazon Connect instance.',
      operationId: 'ListUsers',
    },
  })
