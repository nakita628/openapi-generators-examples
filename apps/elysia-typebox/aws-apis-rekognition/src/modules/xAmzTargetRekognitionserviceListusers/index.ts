import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CollectionIdSchema,
  InternalServerErrorSchema,
  InvalidPaginationTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  ListUsersRequestSchema,
  ListUsersResponseSchema,
  MaxUserResultsSchema,
  PaginationTokenSchema,
  ProvisionedThroughputExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  UserSchema,
  UserIdSchema,
  UserListSchema,
  UserStatusSchema,
} from '../../components/schemas'
import { XAmzTargetRekognitionserviceListusersModel } from './model'

export const xAmzTargetRekognitionserviceListusers = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CollectionId: CollectionIdSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidPaginationTokenException: InvalidPaginationTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListUsersRequest: ListUsersRequestSchema,
    ListUsersResponse: ListUsersResponseSchema,
    MaxUserResults: MaxUserResultsSchema,
    PaginationToken: PaginationTokenSchema,
    ProvisionedThroughputExceededException: ProvisionedThroughputExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    User: UserSchema,
    UserId: UserIdSchema,
    UserList: UserListSchema,
    UserStatus: UserStatusSchema,
  })
  .post('/#X-Amz-Target=RekognitionService.ListUsers', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetRekognitionserviceListusersModel.ListUsersQuery,
    headers: XAmzTargetRekognitionserviceListusersModel.ListUsersHeaders,
    body: 'ListUsersRequest',
    response: {
      200: 'ListUsersResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'InvalidPaginationTokenException',
      483: 'ProvisionedThroughputExceededException',
      484: 'AccessDeniedException',
      485: 'InternalServerError',
      486: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Returns metadata of the User such as <code>UserID</code> in the specified collection. Anonymous User (to reserve faces without any identity) is not returned as part of this request. The results are sorted by system generated primary key ID. If the response is truncated, <code>NextToken</code> is returned in the response that can be used in the subsequent request to retrieve the next set of identities.',
      operationId: 'ListUsers',
    },
  })
