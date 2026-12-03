import { Elysia } from 'elysia'
import {
  AnyLengthStringSchema,
  ComprehendMedicalAsyncJobPropertiesSchema,
  DescribeRxNormInferenceJobRequestSchema,
  DescribeRxNormInferenceJobResponseSchema,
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
import { XAmzTargetComprehendmedical20181030DescriberxnorminferencejobModel } from './model'

export const xAmzTargetComprehendmedical20181030Describerxnorminferencejob = new Elysia()
  .model({
    AnyLengthString: AnyLengthStringSchema,
    ComprehendMedicalAsyncJobProperties: ComprehendMedicalAsyncJobPropertiesSchema,
    DescribeRxNormInferenceJobRequest: DescribeRxNormInferenceJobRequestSchema,
    DescribeRxNormInferenceJobResponse: DescribeRxNormInferenceJobResponseSchema,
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
    '/#X-Amz-Target=ComprehendMedical_20181030.DescribeRxNormInferenceJob',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetComprehendmedical20181030DescriberxnorminferencejobModel.DescribeRxNormInferenceJobHeaders,
      body: 'DescribeRxNormInferenceJobRequest',
      response: {
        200: 'DescribeRxNormInferenceJobResponse',
        480: 'InvalidRequestException',
        481: 'TooManyRequestsException',
        482: 'ResourceNotFoundException',
        483: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          'Gets the properties associated with an InferRxNorm job. Use this operation to get the status of an inference job.',
        operationId: 'DescribeRxNormInferenceJob',
      },
    },
  )
