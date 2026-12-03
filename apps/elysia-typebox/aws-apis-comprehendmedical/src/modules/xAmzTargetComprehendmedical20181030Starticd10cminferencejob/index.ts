import { Elysia } from 'elysia'
import {
  ClientRequestTokenStringSchema,
  IamRoleArnSchema,
  InputDataConfigSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  JobIdSchema,
  JobNameSchema,
  KMSKeySchema,
  LanguageCodeSchema,
  OutputDataConfigSchema,
  ResourceNotFoundExceptionSchema,
  S3BucketSchema,
  S3KeySchema,
  StartICD10CMInferenceJobRequestSchema,
  StartICD10CMInferenceJobResponseSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComprehendmedical20181030Starticd10cminferencejobModel } from './model'

export const xAmzTargetComprehendmedical20181030Starticd10cminferencejob = new Elysia()
  .model({
    ClientRequestTokenString: ClientRequestTokenStringSchema,
    IamRoleArn: IamRoleArnSchema,
    InputDataConfig: InputDataConfigSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    JobId: JobIdSchema,
    JobName: JobNameSchema,
    KMSKey: KMSKeySchema,
    LanguageCode: LanguageCodeSchema,
    OutputDataConfig: OutputDataConfigSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3Bucket: S3BucketSchema,
    S3Key: S3KeySchema,
    StartICD10CMInferenceJobRequest: StartICD10CMInferenceJobRequestSchema,
    StartICD10CMInferenceJobResponse: StartICD10CMInferenceJobResponseSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=ComprehendMedical_20181030.StartICD10CMInferenceJob',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetComprehendmedical20181030Starticd10cminferencejobModel.StartICD10CMInferenceJobHeaders,
      body: 'StartICD10CMInferenceJobRequest',
      response: {
        200: 'StartICD10CMInferenceJobResponse',
        480: 'InvalidRequestException',
        481: 'TooManyRequestsException',
        482: 'ResourceNotFoundException',
        483: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          'Starts an asynchronous job to detect medical conditions and link them to the ICD-10-CM ontology. Use the <code>DescribeICD10CMInferenceJob</code> operation to track the status of a job.',
        operationId: 'StartICD10CMInferenceJob',
      },
    },
  )
