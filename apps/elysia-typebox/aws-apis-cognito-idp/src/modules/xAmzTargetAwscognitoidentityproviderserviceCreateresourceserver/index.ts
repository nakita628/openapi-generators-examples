import { Elysia } from 'elysia'
import {
  CreateResourceServerRequestSchema,
  CreateResourceServerResponseSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  LimitExceededExceptionSchema,
  NotAuthorizedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourceServerIdentifierTypeSchema,
  ResourceServerNameTypeSchema,
  ResourceServerScopeDescriptionTypeSchema,
  ResourceServerScopeListTypeSchema,
  ResourceServerScopeNameTypeSchema,
  ResourceServerScopeTypeSchema,
  ResourceServerTypeSchema,
  TooManyRequestsExceptionSchema,
  UserPoolIdTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceCreateresourceserverModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceCreateresourceserver = new Elysia()
  .model({
    CreateResourceServerRequest: CreateResourceServerRequestSchema,
    CreateResourceServerResponse: CreateResourceServerResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceServerIdentifierType: ResourceServerIdentifierTypeSchema,
    ResourceServerNameType: ResourceServerNameTypeSchema,
    ResourceServerScopeDescriptionType: ResourceServerScopeDescriptionTypeSchema,
    ResourceServerScopeListType: ResourceServerScopeListTypeSchema,
    ResourceServerScopeNameType: ResourceServerScopeNameTypeSchema,
    ResourceServerScopeType: ResourceServerScopeTypeSchema,
    ResourceServerType: ResourceServerTypeSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateResourceServer',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceCreateresourceserverModel.CreateResourceServerHeaders,
      body: 'CreateResourceServerRequest',
      response: {
        200: 'CreateResourceServerResponse',
        480: 'InvalidParameterException',
        481: 'ResourceNotFoundException',
        482: 'NotAuthorizedException',
        483: 'TooManyRequestsException',
        484: 'LimitExceededException',
        485: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Creates a new OAuth2.0 resource server and defines custom scopes within it.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
        operationId: 'CreateResourceServer',
      },
    },
  )
