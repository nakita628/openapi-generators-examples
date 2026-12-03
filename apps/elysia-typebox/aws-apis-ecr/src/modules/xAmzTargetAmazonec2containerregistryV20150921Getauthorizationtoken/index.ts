import { Elysia } from 'elysia'
import {
  AuthorizationDataSchema,
  AuthorizationDataListSchema,
  Base64Schema,
  ExpirationTimestampSchema,
  GetAuthorizationTokenRegistryIdListSchema,
  GetAuthorizationTokenRequestSchema,
  GetAuthorizationTokenResponseSchema,
  InvalidParameterExceptionSchema,
  ProxyEndpointSchema,
  RegistryIdSchema,
  ServerExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerregistryV20150921GetauthorizationtokenModel } from './model'

export const xAmzTargetAmazonec2containerregistryV20150921Getauthorizationtoken = new Elysia()
  .model({
    AuthorizationData: AuthorizationDataSchema,
    AuthorizationDataList: AuthorizationDataListSchema,
    Base64: Base64Schema,
    ExpirationTimestamp: ExpirationTimestampSchema,
    GetAuthorizationTokenRegistryIdList: GetAuthorizationTokenRegistryIdListSchema,
    GetAuthorizationTokenRequest: GetAuthorizationTokenRequestSchema,
    GetAuthorizationTokenResponse: GetAuthorizationTokenResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ProxyEndpoint: ProxyEndpointSchema,
    RegistryId: RegistryIdSchema,
    ServerException: ServerExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetAuthorizationToken',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerregistryV20150921GetauthorizationtokenModel.GetAuthorizationTokenHeaders,
      body: 'GetAuthorizationTokenRequest',
      response: {
        200: 'GetAuthorizationTokenResponse',
        480: 'ServerException',
        481: 'InvalidParameterException',
      },
      detail: {
        tags: [],
        description:
          '<p>Retrieves an authorization token. An authorization token represents your IAM authentication credentials and can be used to access any Amazon ECR registry that your IAM principal has access to. The authorization token is valid for 12 hours.</p> <p>The <code>authorizationToken</code> returned is a base64 encoded string that can be decoded and used in a <code>docker login</code> command to authenticate to a registry. The CLI offers an <code>get-login-password</code> command that simplifies the login process. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/Registries.html#registry_auth">Registry authentication</a> in the <i>Amazon Elastic Container Registry User Guide</i>.</p>',
        operationId: 'GetAuthorizationToken',
      },
    },
  )
