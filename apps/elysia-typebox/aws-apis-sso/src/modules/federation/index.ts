import { Elysia } from 'elysia'
import {
  AccessKeyTypeSchema,
  ExpirationTimestampTypeSchema,
  GetRoleCredentialsResponseSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RoleCredentialsSchema,
  SecretAccessKeyTypeSchema,
  SessionTokenTypeSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { FederationModel } from './model'

export const federation = new Elysia()
  .model({
    AccessKeyType: AccessKeyTypeSchema,
    ExpirationTimestampType: ExpirationTimestampTypeSchema,
    GetRoleCredentialsResponse: GetRoleCredentialsResponseSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleCredentials: RoleCredentialsSchema,
    SecretAccessKeyType: SecretAccessKeyTypeSchema,
    SessionTokenType: SessionTokenTypeSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .get(
    '/federation/credentials#role_name&account_id&x-amz-sso_bearer_token',
    ({ query, headers }) => { throw new Error('Not implemented') },
    {
      query: FederationModel.GetRoleCredentialsQuery,
      headers: FederationModel.GetRoleCredentialsHeaders,
      response: {
        200: 'GetRoleCredentialsResponse',
        480: 'InvalidRequestException',
        481: 'UnauthorizedException',
        482: 'TooManyRequestsException',
        483: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description:
          'Returns the STS short-term credentials for a given role name that is assigned to the user.',
        operationId: 'GetRoleCredentials',
      },
    },
  )
