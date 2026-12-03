import { Elysia } from 'elysia'
import {
  ArnTypeSchema,
  CompletionMessageTypeSchema,
  DateTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  LongTypeSchema,
  NotAuthorizedExceptionSchema,
  PreSignedUrlTypeSchema,
  PreconditionNotMetExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StartUserImportJobRequestSchema,
  StartUserImportJobResponseSchema,
  TooManyRequestsExceptionSchema,
  UserImportJobIdTypeSchema,
  UserImportJobNameTypeSchema,
  UserImportJobStatusTypeSchema,
  UserImportJobTypeSchema,
  UserPoolIdTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceStartuserimportjobModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceStartuserimportjob = new Elysia()
  .model({
    ArnType: ArnTypeSchema,
    CompletionMessageType: CompletionMessageTypeSchema,
    DateType: DateTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LongType: LongTypeSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    PreSignedUrlType: PreSignedUrlTypeSchema,
    PreconditionNotMetException: PreconditionNotMetExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StartUserImportJobRequest: StartUserImportJobRequestSchema,
    StartUserImportJobResponse: StartUserImportJobResponseSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserImportJobIdType: UserImportJobIdTypeSchema,
    UserImportJobNameType: UserImportJobNameTypeSchema,
    UserImportJobStatusType: UserImportJobStatusTypeSchema,
    UserImportJobType: UserImportJobTypeSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.StartUserImportJob',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceStartuserimportjobModel.StartUserImportJobHeaders,
      body: 'StartUserImportJobRequest',
      response: {
        200: 'StartUserImportJobResponse',
        480: 'ResourceNotFoundException',
        481: 'InvalidParameterException',
        482: 'TooManyRequestsException',
        483: 'InternalErrorException',
        484: 'PreconditionNotMetException',
        485: 'NotAuthorizedException',
      },
      detail: {
        tags: [],
        description: 'Starts the user import.',
        operationId: 'StartUserImportJob',
      },
    },
  )
