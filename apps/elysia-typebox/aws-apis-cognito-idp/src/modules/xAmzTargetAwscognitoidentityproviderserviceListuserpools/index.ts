import { Elysia } from 'elysia'
import {
  ArnTypeSchema,
  CustomEmailLambdaVersionConfigTypeSchema,
  CustomEmailSenderLambdaVersionTypeSchema,
  CustomSMSLambdaVersionConfigTypeSchema,
  CustomSMSSenderLambdaVersionTypeSchema,
  DateTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  LambdaConfigTypeSchema,
  ListUserPoolsRequestSchema,
  ListUserPoolsResponseSchema,
  NotAuthorizedExceptionSchema,
  PaginationKeyTypeSchema,
  PoolQueryLimitTypeSchema,
  StatusTypeSchema,
  TooManyRequestsExceptionSchema,
  UserPoolDescriptionTypeSchema,
  UserPoolIdTypeSchema,
  UserPoolListTypeSchema,
  UserPoolNameTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceListuserpoolsModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceListuserpools = new Elysia()
  .model({
    ArnType: ArnTypeSchema,
    CustomEmailLambdaVersionConfigType: CustomEmailLambdaVersionConfigTypeSchema,
    CustomEmailSenderLambdaVersionType: CustomEmailSenderLambdaVersionTypeSchema,
    CustomSMSLambdaVersionConfigType: CustomSMSLambdaVersionConfigTypeSchema,
    CustomSMSSenderLambdaVersionType: CustomSMSSenderLambdaVersionTypeSchema,
    DateType: DateTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LambdaConfigType: LambdaConfigTypeSchema,
    ListUserPoolsRequest: ListUserPoolsRequestSchema,
    ListUserPoolsResponse: ListUserPoolsResponseSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    PaginationKeyType: PaginationKeyTypeSchema,
    PoolQueryLimitType: PoolQueryLimitTypeSchema,
    StatusType: StatusTypeSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserPoolDescriptionType: UserPoolDescriptionTypeSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
    UserPoolListType: UserPoolListTypeSchema,
    UserPoolNameType: UserPoolNameTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPools',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAwscognitoidentityproviderserviceListuserpoolsModel.ListUserPoolsQuery,
      headers: XAmzTargetAwscognitoidentityproviderserviceListuserpoolsModel.ListUserPoolsHeaders,
      body: 'ListUserPoolsRequest',
      response: {
        200: 'ListUserPoolsResponse',
        480: 'InvalidParameterException',
        481: 'TooManyRequestsException',
        482: 'NotAuthorizedException',
        483: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Lists the user pools associated with an Amazon Web Services account.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
        operationId: 'ListUserPools',
      },
    },
  )
