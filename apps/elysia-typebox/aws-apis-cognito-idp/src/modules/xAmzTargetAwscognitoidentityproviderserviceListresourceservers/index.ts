import { Elysia } from 'elysia'
import {
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  ListResourceServersLimitTypeSchema,
  ListResourceServersRequestSchema,
  ListResourceServersResponseSchema,
  NotAuthorizedExceptionSchema,
  PaginationKeyTypeSchema,
  ResourceNotFoundExceptionSchema,
  ResourceServerIdentifierTypeSchema,
  ResourceServerNameTypeSchema,
  ResourceServerScopeDescriptionTypeSchema,
  ResourceServerScopeListTypeSchema,
  ResourceServerScopeNameTypeSchema,
  ResourceServerScopeTypeSchema,
  ResourceServerTypeSchema,
  ResourceServersListTypeSchema,
  TooManyRequestsExceptionSchema,
  UserPoolIdTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceListresourceserversModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceListresourceservers = new Elysia()
  .model({
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListResourceServersLimitType: ListResourceServersLimitTypeSchema,
    ListResourceServersRequest: ListResourceServersRequestSchema,
    ListResourceServersResponse: ListResourceServersResponseSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    PaginationKeyType: PaginationKeyTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceServerIdentifierType: ResourceServerIdentifierTypeSchema,
    ResourceServerNameType: ResourceServerNameTypeSchema,
    ResourceServerScopeDescriptionType: ResourceServerScopeDescriptionTypeSchema,
    ResourceServerScopeListType: ResourceServerScopeListTypeSchema,
    ResourceServerScopeNameType: ResourceServerScopeNameTypeSchema,
    ResourceServerScopeType: ResourceServerScopeTypeSchema,
    ResourceServerType: ResourceServerTypeSchema,
    ResourceServersListType: ResourceServersListTypeSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListResourceServers',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwscognitoidentityproviderserviceListresourceserversModel.ListResourceServersQuery,
      headers:
        XAmzTargetAwscognitoidentityproviderserviceListresourceserversModel.ListResourceServersHeaders,
      body: 'ListResourceServersRequest',
      response: {
        200: 'ListResourceServersResponse',
        480: 'InvalidParameterException',
        481: 'ResourceNotFoundException',
        482: 'NotAuthorizedException',
        483: 'TooManyRequestsException',
        484: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Lists the resource servers for a user pool.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
        operationId: 'ListResourceServers',
      },
    },
  )
