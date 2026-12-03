import { Elysia } from 'elysia'
import {
  ArnTypeSchema,
  CreateUserPoolDomainRequestSchema,
  CreateUserPoolDomainResponseSchema,
  CustomDomainConfigTypeSchema,
  DomainTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  LimitExceededExceptionSchema,
  NotAuthorizedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UserPoolIdTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceCreateuserpooldomainModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceCreateuserpooldomain = new Elysia()
  .model({
    ArnType: ArnTypeSchema,
    CreateUserPoolDomainRequest: CreateUserPoolDomainRequestSchema,
    CreateUserPoolDomainResponse: CreateUserPoolDomainResponseSchema,
    CustomDomainConfigType: CustomDomainConfigTypeSchema,
    DomainType: DomainTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolDomain',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceCreateuserpooldomainModel.CreateUserPoolDomainHeaders,
      body: 'CreateUserPoolDomainRequest',
      response: {
        200: 'CreateUserPoolDomainResponse',
        480: 'InvalidParameterException',
        481: 'NotAuthorizedException',
        482: 'ResourceNotFoundException',
        483: 'LimitExceededException',
        484: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Creates a new domain for a user pool.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
        operationId: 'CreateUserPoolDomain',
      },
    },
  )
