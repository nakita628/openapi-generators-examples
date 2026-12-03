import { Elysia } from 'elysia'
import {
  ArnTypeSchema,
  CompletionMessageTypeSchema,
  DateTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  ListUserImportJobsRequestSchema,
  ListUserImportJobsResponseSchema,
  LongTypeSchema,
  NotAuthorizedExceptionSchema,
  PaginationKeyTypeSchema,
  PoolQueryLimitTypeSchema,
  PreSignedUrlTypeSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UserImportJobIdTypeSchema,
  UserImportJobNameTypeSchema,
  UserImportJobStatusTypeSchema,
  UserImportJobTypeSchema,
  UserImportJobsListTypeSchema,
  UserPoolIdTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceListuserimportjobsModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceListuserimportjobs = new Elysia()
  .model({
    ArnType: ArnTypeSchema,
    CompletionMessageType: CompletionMessageTypeSchema,
    DateType: DateTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListUserImportJobsRequest: ListUserImportJobsRequestSchema,
    ListUserImportJobsResponse: ListUserImportJobsResponseSchema,
    LongType: LongTypeSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    PaginationKeyType: PaginationKeyTypeSchema,
    PoolQueryLimitType: PoolQueryLimitTypeSchema,
    PreSignedUrlType: PreSignedUrlTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserImportJobIdType: UserImportJobIdTypeSchema,
    UserImportJobNameType: UserImportJobNameTypeSchema,
    UserImportJobStatusType: UserImportJobStatusTypeSchema,
    UserImportJobType: UserImportJobTypeSchema,
    UserImportJobsListType: UserImportJobsListTypeSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserImportJobs',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceListuserimportjobsModel.ListUserImportJobsHeaders,
      body: 'ListUserImportJobsRequest',
      response: {
        200: 'ListUserImportJobsResponse',
        480: 'ResourceNotFoundException',
        481: 'InvalidParameterException',
        482: 'TooManyRequestsException',
        483: 'NotAuthorizedException',
        484: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Lists user import jobs for a user pool.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
        operationId: 'ListUserImportJobs',
      },
    },
  )
