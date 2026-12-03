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
  StartRxNormInferenceJobRequestSchema,
  StartRxNormInferenceJobResponseSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComprehendmedical20181030StartrxnorminferencejobModel } from './model'

export const xAmzTargetComprehendmedical20181030Startrxnorminferencejob = new Elysia()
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
    StartRxNormInferenceJobRequest: StartRxNormInferenceJobRequestSchema,
    StartRxNormInferenceJobResponse: StartRxNormInferenceJobResponseSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=ComprehendMedical_20181030.StartRxNormInferenceJob',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetComprehendmedical20181030StartrxnorminferencejobModel.StartRxNormInferenceJobHeaders,
      body: 'StartRxNormInferenceJobRequest',
      response: {
        200: 'StartRxNormInferenceJobResponse',
        480: 'InvalidRequestException',
        481: 'TooManyRequestsException',
        482: 'ResourceNotFoundException',
        483: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          'Starts an asynchronous job to detect medication entities and link them to the RxNorm ontology. Use the <code>DescribeRxNormInferenceJob</code> operation to track the status of a job.',
        operationId: 'StartRxNormInferenceJob',
      },
    },
  )
