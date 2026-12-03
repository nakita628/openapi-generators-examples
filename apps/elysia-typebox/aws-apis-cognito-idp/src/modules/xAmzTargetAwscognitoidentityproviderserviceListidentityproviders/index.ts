import { Elysia } from 'elysia'
import {
  DateTypeSchema,
  IdentityProviderTypeTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  ListIdentityProvidersRequestSchema,
  ListIdentityProvidersResponseSchema,
  ListProvidersLimitTypeSchema,
  NotAuthorizedExceptionSchema,
  PaginationKeyTypeSchema,
  ProviderDescriptionSchema,
  ProviderNameTypeSchema,
  ProvidersListTypeSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UserPoolIdTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceListidentityprovidersModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceListidentityproviders = new Elysia()
  .model({
    DateType: DateTypeSchema,
    IdentityProviderTypeType: IdentityProviderTypeTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListIdentityProvidersRequest: ListIdentityProvidersRequestSchema,
    ListIdentityProvidersResponse: ListIdentityProvidersResponseSchema,
    ListProvidersLimitType: ListProvidersLimitTypeSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    PaginationKeyType: PaginationKeyTypeSchema,
    ProviderDescription: ProviderDescriptionSchema,
    ProviderNameType: ProviderNameTypeSchema,
    ProvidersListType: ProvidersListTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListIdentityProviders',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwscognitoidentityproviderserviceListidentityprovidersModel.ListIdentityProvidersQuery,
      headers:
        XAmzTargetAwscognitoidentityproviderserviceListidentityprovidersModel.ListIdentityProvidersHeaders,
      body: 'ListIdentityProvidersRequest',
      response: {
        200: 'ListIdentityProvidersResponse',
        480: 'InvalidParameterException',
        481: 'ResourceNotFoundException',
        482: 'NotAuthorizedException',
        483: 'TooManyRequestsException',
        484: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Lists information about all IdPs for a user pool.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
        operationId: 'ListIdentityProviders',
      },
    },
  )
