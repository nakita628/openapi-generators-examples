import { Elysia } from 'elysia'
import {
  ArnTypeSchema,
  CompletionMessageTypeSchema,
  CreateUserImportJobRequestSchema,
  CreateUserImportJobResponseSchema,
  DateTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  LimitExceededExceptionSchema,
  LongTypeSchema,
  NotAuthorizedExceptionSchema,
  PreSignedUrlTypeSchema,
  PreconditionNotMetExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UserImportJobIdTypeSchema,
  UserImportJobNameTypeSchema,
  UserImportJobStatusTypeSchema,
  UserImportJobTypeSchema,
  UserPoolIdTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceCreateuserimportjobModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceCreateuserimportjob = new Elysia()
  .model({
    ArnType: ArnTypeSchema,
    CompletionMessageType: CompletionMessageTypeSchema,
    CreateUserImportJobRequest: CreateUserImportJobRequestSchema,
    CreateUserImportJobResponse: CreateUserImportJobResponseSchema,
    DateType: DateTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    LongType: LongTypeSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    PreSignedUrlType: PreSignedUrlTypeSchema,
    PreconditionNotMetException: PreconditionNotMetExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserImportJobIdType: UserImportJobIdTypeSchema,
    UserImportJobNameType: UserImportJobNameTypeSchema,
    UserImportJobStatusType: UserImportJobStatusTypeSchema,
    UserImportJobType: UserImportJobTypeSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserImportJob',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceCreateuserimportjobModel.CreateUserImportJobHeaders,
      body: 'CreateUserImportJobRequest',
      response: {
        200: 'CreateUserImportJobResponse',
        480: 'ResourceNotFoundException',
        481: 'InvalidParameterException',
        482: 'TooManyRequestsException',
        483: 'PreconditionNotMetException',
        484: 'NotAuthorizedException',
        485: 'LimitExceededException',
        486: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Creates a user import job.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
        operationId: 'CreateUserImportJob',
      },
    },
  )
