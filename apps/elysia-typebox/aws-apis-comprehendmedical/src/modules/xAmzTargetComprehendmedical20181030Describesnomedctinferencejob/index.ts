import { Elysia } from 'elysia'
import {
  AnyLengthStringSchema,
  ComprehendMedicalAsyncJobPropertiesSchema,
  DescribeSNOMEDCTInferenceJobRequestSchema,
  DescribeSNOMEDCTInferenceJobResponseSchema,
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
import { XAmzTargetComprehendmedical20181030DescribesnomedctinferencejobModel } from './model'

export const xAmzTargetComprehendmedical20181030Describesnomedctinferencejob = new Elysia()
  .model({
    AnyLengthString: AnyLengthStringSchema,
    ComprehendMedicalAsyncJobProperties: ComprehendMedicalAsyncJobPropertiesSchema,
    DescribeSNOMEDCTInferenceJobRequest: DescribeSNOMEDCTInferenceJobRequestSchema,
    DescribeSNOMEDCTInferenceJobResponse: DescribeSNOMEDCTInferenceJobResponseSchema,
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
    '/#X-Amz-Target=ComprehendMedical_20181030.DescribeSNOMEDCTInferenceJob',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetComprehendmedical20181030DescribesnomedctinferencejobModel.DescribeSNOMEDCTInferenceJobHeaders,
      body: 'DescribeSNOMEDCTInferenceJobRequest',
      response: {
        200: 'DescribeSNOMEDCTInferenceJobResponse',
        480: 'InvalidRequestException',
        481: 'TooManyRequestsException',
        482: 'ResourceNotFoundException',
        483: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          ' Gets the properties associated with an InferSNOMEDCT job. Use this operation to get the status of an inference job. ',
        operationId: 'DescribeSNOMEDCTInferenceJob',
      },
    },
  )
