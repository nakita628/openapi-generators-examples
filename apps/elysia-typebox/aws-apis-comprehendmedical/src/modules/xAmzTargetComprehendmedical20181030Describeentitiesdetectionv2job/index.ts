import { Elysia } from 'elysia'
import {
  AnyLengthStringSchema,
  ComprehendMedicalAsyncJobPropertiesSchema,
  DescribeEntitiesDetectionV2JobRequestSchema,
  DescribeEntitiesDetectionV2JobResponseSchema,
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
import { XAmzTargetComprehendmedical20181030Describeentitiesdetectionv2jobModel } from './model'

export const xAmzTargetComprehendmedical20181030Describeentitiesdetectionv2job = new Elysia()
  .model({
    AnyLengthString: AnyLengthStringSchema,
    ComprehendMedicalAsyncJobProperties: ComprehendMedicalAsyncJobPropertiesSchema,
    DescribeEntitiesDetectionV2JobRequest: DescribeEntitiesDetectionV2JobRequestSchema,
    DescribeEntitiesDetectionV2JobResponse: DescribeEntitiesDetectionV2JobResponseSchema,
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
    '/#X-Amz-Target=ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetComprehendmedical20181030Describeentitiesdetectionv2jobModel.DescribeEntitiesDetectionV2JobHeaders,
      body: 'DescribeEntitiesDetectionV2JobRequest',
      response: {
        200: 'DescribeEntitiesDetectionV2JobResponse',
        480: 'InvalidRequestException',
        481: 'TooManyRequestsException',
        482: 'ResourceNotFoundException',
        483: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          'Gets the properties associated with a medical entities detection job. Use this operation to get the status of a detection job.',
        operationId: 'DescribeEntitiesDetectionV2Job',
      },
    },
  )
