import { Elysia } from 'elysia'
import {
  ArnTypeSchema,
  CompletionMessageTypeSchema,
  DateTypeSchema,
  DescribeUserImportJobRequestSchema,
  DescribeUserImportJobResponseSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  LongTypeSchema,
  NotAuthorizedExceptionSchema,
  PreSignedUrlTypeSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UserImportJobIdTypeSchema,
  UserImportJobNameTypeSchema,
  UserImportJobStatusTypeSchema,
  UserImportJobTypeSchema,
  UserPoolIdTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceDescribeuserimportjobModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceDescribeuserimportjob = new Elysia()
  .model({
    ArnType: ArnTypeSchema,
    CompletionMessageType: CompletionMessageTypeSchema,
    DateType: DateTypeSchema,
    DescribeUserImportJobRequest: DescribeUserImportJobRequestSchema,
    DescribeUserImportJobResponse: DescribeUserImportJobResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LongType: LongTypeSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    PreSignedUrlType: PreSignedUrlTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserImportJobIdType: UserImportJobIdTypeSchema,
    UserImportJobNameType: UserImportJobNameTypeSchema,
    UserImportJobStatusType: UserImportJobStatusTypeSchema,
    UserImportJobType: UserImportJobTypeSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserImportJob',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceDescribeuserimportjobModel.DescribeUserImportJobHeaders,
      body: 'DescribeUserImportJobRequest',
      response: {
        200: 'DescribeUserImportJobResponse',
        480: 'ResourceNotFoundException',
        481: 'InvalidParameterException',
        482: 'TooManyRequestsException',
        483: 'NotAuthorizedException',
        484: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description: 'Describes the user import job.',
        operationId: 'DescribeUserImportJob',
      },
    },
  )
