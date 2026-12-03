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
  StopUserImportJobRequestSchema,
  StopUserImportJobResponseSchema,
  TooManyRequestsExceptionSchema,
  UserImportJobIdTypeSchema,
  UserImportJobNameTypeSchema,
  UserImportJobStatusTypeSchema,
  UserImportJobTypeSchema,
  UserPoolIdTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceStopuserimportjobModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceStopuserimportjob = new Elysia()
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
    StopUserImportJobRequest: StopUserImportJobRequestSchema,
    StopUserImportJobResponse: StopUserImportJobResponseSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserImportJobIdType: UserImportJobIdTypeSchema,
    UserImportJobNameType: UserImportJobNameTypeSchema,
    UserImportJobStatusType: UserImportJobStatusTypeSchema,
    UserImportJobType: UserImportJobTypeSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.StopUserImportJob',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceStopuserimportjobModel.StopUserImportJobHeaders,
      body: 'StopUserImportJobRequest',
      response: {
        200: 'StopUserImportJobResponse',
        480: 'ResourceNotFoundException',
        481: 'InvalidParameterException',
        482: 'TooManyRequestsException',
        483: 'InternalErrorException',
        484: 'PreconditionNotMetException',
        485: 'NotAuthorizedException',
      },
      detail: {
        tags: [],
        description: 'Stops the user import job.',
        operationId: 'StopUserImportJob',
      },
    },
  )
