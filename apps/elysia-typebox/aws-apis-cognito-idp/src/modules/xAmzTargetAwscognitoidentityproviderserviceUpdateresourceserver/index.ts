import { Elysia } from 'elysia'
import {
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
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
  UpdateResourceServerRequestSchema,
  UpdateResourceServerResponseSchema,
  UserPoolIdTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceUpdateresourceserverModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceUpdateresourceserver = new Elysia()
  .model({
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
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
    UpdateResourceServerRequest: UpdateResourceServerRequestSchema,
    UpdateResourceServerResponse: UpdateResourceServerResponseSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateResourceServer',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceUpdateresourceserverModel.UpdateResourceServerHeaders,
      body: 'UpdateResourceServerRequest',
      response: {
        200: 'UpdateResourceServerResponse',
        480: 'InvalidParameterException',
        481: 'ResourceNotFoundException',
        482: 'NotAuthorizedException',
        483: 'TooManyRequestsException',
        484: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Updates the name and scopes of resource server. All other fields are read-only.</p> <important> <p>If you don\'t provide a value for an attribute, it is set to the default value.</p> </important> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
        operationId: 'UpdateResourceServer',
      },
    },
  )
