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
  StartEntitiesDetectionV2JobRequestSchema,
  StartEntitiesDetectionV2JobResponseSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComprehendmedical20181030Startentitiesdetectionv2jobModel } from './model'

export const xAmzTargetComprehendmedical20181030Startentitiesdetectionv2job = new Elysia()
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
    StartEntitiesDetectionV2JobRequest: StartEntitiesDetectionV2JobRequestSchema,
    StartEntitiesDetectionV2JobResponse: StartEntitiesDetectionV2JobResponseSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=ComprehendMedical_20181030.StartEntitiesDetectionV2Job',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetComprehendmedical20181030Startentitiesdetectionv2jobModel.StartEntitiesDetectionV2JobHeaders,
      body: 'StartEntitiesDetectionV2JobRequest',
      response: {
        200: 'StartEntitiesDetectionV2JobResponse',
        480: 'InvalidRequestException',
        481: 'TooManyRequestsException',
        482: 'ResourceNotFoundException',
        483: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          'Starts an asynchronous medical entity detection job for a collection of documents. Use the <code>DescribeEntitiesDetectionV2Job</code> operation to track the status of a job.',
        operationId: 'StartEntitiesDetectionV2Job',
      },
    },
  )
