import { Elysia } from 'elysia'
import {
  ARNSchema,
  AgentResourceIdSchema,
  CredentialsSchema,
  DuplicateResourceExceptionSchema,
  GetFederationTokenResponseSchema,
  InternalServiceExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SecurityTokenSchema,
  Timestamp2Schema,
  UrlSchema,
  UserNotFoundExceptionSchema,
} from '../../components/schemas'
import { UserModel } from './model'

export const user = new Elysia()
  .model({
    ARN: ARNSchema,
    AgentResourceId: AgentResourceIdSchema,
    Credentials: CredentialsSchema,
    DuplicateResourceException: DuplicateResourceExceptionSchema,
    GetFederationTokenResponse: GetFederationTokenResponseSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SecurityToken: SecurityTokenSchema,
    Timestamp2: Timestamp2Schema,
    Url: UrlSchema,
    UserNotFoundException: UserNotFoundExceptionSchema,
  })
  .get('/user/federate/:InstanceId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.GetFederationTokenParams,
    headers: UserModel.GetFederationTokenHeaders,
    response: {
      200: 'GetFederationTokenResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'UserNotFoundException',
      484: 'InternalServiceException',
      485: 'DuplicateResourceException',
    },
    detail: {
      tags: [],
      description:
        "<p>Retrieves a token for federation.</p> <note> <p>This API doesn't support root users. If you try to invoke GetFederationToken with root credentials, an error message similar to the following one appears: </p> <p> <code>Provided identity: Principal: .... User: .... cannot be used for federation with Amazon Connect</code> </p> </note>",
      operationId: 'GetFederationToken',
    },
  })
