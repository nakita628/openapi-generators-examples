import { Elysia } from 'elysia'
import {
  ClientIdTypeSchema,
  ClientNameTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  ListUserPoolClientsRequestSchema,
  ListUserPoolClientsResponseSchema,
  NotAuthorizedExceptionSchema,
  PaginationKeySchema,
  QueryLimitSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UserPoolClientDescriptionSchema,
  UserPoolClientListTypeSchema,
  UserPoolIdTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceListuserpoolclientsModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceListuserpoolclients = new Elysia()
  .model({
    ClientIdType: ClientIdTypeSchema,
    ClientNameType: ClientNameTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListUserPoolClientsRequest: ListUserPoolClientsRequestSchema,
    ListUserPoolClientsResponse: ListUserPoolClientsResponseSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    PaginationKey: PaginationKeySchema,
    QueryLimit: QueryLimitSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserPoolClientDescription: UserPoolClientDescriptionSchema,
    UserPoolClientListType: UserPoolClientListTypeSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPoolClients',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwscognitoidentityproviderserviceListuserpoolclientsModel.ListUserPoolClientsQuery,
      headers:
        XAmzTargetAwscognitoidentityproviderserviceListuserpoolclientsModel.ListUserPoolClientsHeaders,
      body: 'ListUserPoolClientsRequest',
      response: {
        200: 'ListUserPoolClientsResponse',
        480: 'InvalidParameterException',
        481: 'ResourceNotFoundException',
        482: 'TooManyRequestsException',
        483: 'NotAuthorizedException',
        484: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Lists the clients that have been created for the specified user pool.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
        operationId: 'ListUserPoolClients',
      },
    },
  )
