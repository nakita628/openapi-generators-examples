import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DatasetIdentifierSchema,
  IamRoleArnSchema,
  IdempotenceTokenSchema,
  IngestionInputConfigurationSchema,
  IngestionJobIdSchema,
  IngestionJobStatusSchema,
  IngestionS3InputConfigurationSchema,
  InternalServerExceptionSchema,
  KeyPatternSchema,
  ResourceNotFoundExceptionSchema,
  S3BucketSchema,
  S3PrefixSchema,
  ServiceQuotaExceededExceptionSchema,
  StartDataIngestionJobRequestSchema,
  StartDataIngestionJobResponseSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwslookoutequipmentfrontendserviceStartdataingestionjobModel } from './model'

export const xAmzTargetAwslookoutequipmentfrontendserviceStartdataingestionjob = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DatasetIdentifier: DatasetIdentifierSchema,
    IamRoleArn: IamRoleArnSchema,
    IdempotenceToken: IdempotenceTokenSchema,
    IngestionInputConfiguration: IngestionInputConfigurationSchema,
    IngestionJobId: IngestionJobIdSchema,
    IngestionJobStatus: IngestionJobStatusSchema,
    IngestionS3InputConfiguration: IngestionS3InputConfigurationSchema,
    InternalServerException: InternalServerExceptionSchema,
    KeyPattern: KeyPatternSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3Bucket: S3BucketSchema,
    S3Prefix: S3PrefixSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    StartDataIngestionJobRequest: StartDataIngestionJobRequestSchema,
    StartDataIngestionJobResponse: StartDataIngestionJobResponseSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.StartDataIngestionJob',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwslookoutequipmentfrontendserviceStartdataingestionjobModel.StartDataIngestionJobHeaders,
      body: 'StartDataIngestionJobRequest',
      response: {
        200: 'StartDataIngestionJobResponse',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'ConflictException',
        483: 'ThrottlingException',
        484: 'ServiceQuotaExceededException',
        485: 'AccessDeniedException',
        486: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          'Starts a data ingestion job. Amazon Lookout for Equipment returns the job status. ',
        operationId: 'StartDataIngestionJob',
      },
    },
  )
