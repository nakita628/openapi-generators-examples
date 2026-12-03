import { Elysia } from 'elysia'
import {
  AnyLengthStringSchema,
  ComprehendMedicalAsyncJobPropertiesSchema,
  DescribePHIDetectionJobRequestSchema,
  DescribePHIDetectionJobResponseSchema,
  IamRoleArnSchema,
  InputDataConfigSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  JobIdSchema,
  JobNameSchema,
  JobStatusSchema,
  KMSKeySchema,
  LanguageCodeSchema,
  ManifestFilePathSchema,
  ModelVersionSchema,
  OutputDataConfigSchema,
  ResourceNotFoundExceptionSchema,
  S3BucketSchema,
  S3KeySchema,
  TimestampSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComprehendmedical20181030DescribephidetectionjobModel } from './model'

export const xAmzTargetComprehendmedical20181030Describephidetectionjob = new Elysia()
  .model({
    AnyLengthString: AnyLengthStringSchema,
    ComprehendMedicalAsyncJobProperties: ComprehendMedicalAsyncJobPropertiesSchema,
    DescribePHIDetectionJobRequest: DescribePHIDetectionJobRequestSchema,
    DescribePHIDetectionJobResponse: DescribePHIDetectionJobResponseSchema,
    IamRoleArn: IamRoleArnSchema,
    InputDataConfig: InputDataConfigSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    JobId: JobIdSchema,
    JobName: JobNameSchema,
    JobStatus: JobStatusSchema,
    KMSKey: KMSKeySchema,
    LanguageCode: LanguageCodeSchema,
    ManifestFilePath: ManifestFilePathSchema,
    ModelVersion: ModelVersionSchema,
    OutputDataConfig: OutputDataConfigSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3Bucket: S3BucketSchema,
    S3Key: S3KeySchema,
    Timestamp: TimestampSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=ComprehendMedical_20181030.DescribePHIDetectionJob',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetComprehendmedical20181030DescribephidetectionjobModel.DescribePHIDetectionJobHeaders,
      body: 'DescribePHIDetectionJobRequest',
      response: {
        200: 'DescribePHIDetectionJobResponse',
        480: 'InvalidRequestException',
        481: 'TooManyRequestsException',
        482: 'ResourceNotFoundException',
        483: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          'Gets the properties associated with a protected health information (PHI) detection job. Use this operation to get the status of a detection job.',
        operationId: 'DescribePHIDetectionJob',
      },
    },
  )
