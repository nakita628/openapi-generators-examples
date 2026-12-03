import { Elysia } from 'elysia'
import {
  ArnSchema,
  HomeDirectorySchema,
  HomeDirectoryTypeSchema,
  InternalServiceErrorSchema,
  InvalidNextTokenExceptionSchema,
  InvalidRequestExceptionSchema,
  ListUsersRequestSchema,
  ListUsersResponseSchema,
  ListedUserSchema,
  ListedUsersSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  RoleSchema,
  ServerIdSchema,
  ServiceUnavailableExceptionSchema,
  SshPublicKeyCountSchema,
  UserNameSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceListusersModel } from './model'

export const xAmzTargetTransferserviceListusers = new Elysia()
  .model({
    Arn: ArnSchema,
    HomeDirectory: HomeDirectorySchema,
    HomeDirectoryType: HomeDirectoryTypeSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListUsersRequest: ListUsersRequestSchema,
    ListUsersResponse: ListUsersResponseSchema,
    ListedUser: ListedUserSchema,
    ListedUsers: ListedUsersSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Role: RoleSchema,
    ServerId: ServerIdSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    SshPublicKeyCount: SshPublicKeyCountSchema,
    UserName: UserNameSchema,
  })
  .post('/#X-Amz-Target=TransferService.ListUsers', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetTransferserviceListusersModel.ListUsersQuery,
    headers: XAmzTargetTransferserviceListusersModel.ListUsersHeaders,
    body: 'ListUsersRequest',
    response: {
      200: 'ListUsersResponse',
      480: 'ServiceUnavailableException',
      481: 'InternalServiceError',
      482: 'InvalidNextTokenException',
      483: 'InvalidRequestException',
      484: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Lists the users for a file transfer protocol-enabled server that you specify by passing the <code>ServerId</code> parameter.',
      operationId: 'ListUsers',
    },
  })
