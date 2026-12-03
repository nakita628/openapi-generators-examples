import { Elysia } from 'elysia'
import {
  AnyLengthStringSchema,
  ComprehendMedicalAsyncJobPropertiesSchema,
  DescribeICD10CMInferenceJobRequestSchema,
  DescribeICD10CMInferenceJobResponseSchema,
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
import { XAmzTargetComprehendmedical20181030Describeicd10cminferencejobModel } from './model'

export const xAmzTargetComprehendmedical20181030Describeicd10cminferencejob = new Elysia()
  .model({
    AnyLengthString: AnyLengthStringSchema,
    ComprehendMedicalAsyncJobProperties: ComprehendMedicalAsyncJobPropertiesSchema,
    DescribeICD10CMInferenceJobRequest: DescribeICD10CMInferenceJobRequestSchema,
    DescribeICD10CMInferenceJobResponse: DescribeICD10CMInferenceJobResponseSchema,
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
    '/#X-Amz-Target=ComprehendMedical_20181030.DescribeICD10CMInferenceJob',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetComprehendmedical20181030Describeicd10cminferencejobModel.DescribeICD10CMInferenceJobHeaders,
      body: 'DescribeICD10CMInferenceJobRequest',
      response: {
        200: 'DescribeICD10CMInferenceJobResponse',
        480: 'InvalidRequestException',
        481: 'TooManyRequestsException',
        482: 'ResourceNotFoundException',
        483: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          'Gets the properties associated with an InferICD10CM job. Use this operation to get the status of an inference job.',
        operationId: 'DescribeICD10CMInferenceJob',
      },
    },
  )
