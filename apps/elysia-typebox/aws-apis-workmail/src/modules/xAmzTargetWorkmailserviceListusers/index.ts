import { Elysia } from 'elysia'
import {
  EmailAddressSchema,
  EntityStateSchema,
  InvalidParameterExceptionSchema,
  ListUsersRequestSchema,
  ListUsersResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  StringSchema,
  TimestampSchema,
  UserSchema,
  UserNameSchema,
  UserRoleSchema,
  UsersSchema,
  WorkMailIdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceListusersModel } from './model'

export const xAmzTargetWorkmailserviceListusers = new Elysia()
  .model({
    EmailAddress: EmailAddressSchema,
    EntityState: EntityStateSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListUsersRequest: ListUsersRequestSchema,
    ListUsersResponse: ListUsersResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    User: UserSchema,
    UserName: UserNameSchema,
    UserRole: UserRoleSchema,
    Users: UsersSchema,
    WorkMailIdentifier: WorkMailIdentifierSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.ListUsers', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetWorkmailserviceListusersModel.ListUsersQuery,
    headers: XAmzTargetWorkmailserviceListusersModel.ListUsersHeaders,
    body: 'ListUsersRequest',
    response: {
      200: 'ListUsersResponse',
      480: 'InvalidParameterException',
      481: 'OrganizationNotFoundException',
      482: 'OrganizationStateException',
    },
    detail: {
      tags: [],
      description: "Returns summaries of the organization's users.",
      operationId: 'ListUsers',
    },
  })
