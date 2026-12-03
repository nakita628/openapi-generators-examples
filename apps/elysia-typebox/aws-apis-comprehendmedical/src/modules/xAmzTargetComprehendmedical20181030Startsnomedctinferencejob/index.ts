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
  StartSNOMEDCTInferenceJobRequestSchema,
  StartSNOMEDCTInferenceJobResponseSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComprehendmedical20181030StartsnomedctinferencejobModel } from './model'

export const xAmzTargetComprehendmedical20181030Startsnomedctinferencejob = new Elysia()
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
    StartSNOMEDCTInferenceJobRequest: StartSNOMEDCTInferenceJobRequestSchema,
    StartSNOMEDCTInferenceJobResponse: StartSNOMEDCTInferenceJobResponseSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=ComprehendMedical_20181030.StartSNOMEDCTInferenceJob',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetComprehendmedical20181030StartsnomedctinferencejobModel.StartSNOMEDCTInferenceJobHeaders,
      body: 'StartSNOMEDCTInferenceJobRequest',
      response: {
        200: 'StartSNOMEDCTInferenceJobResponse',
        480: 'InvalidRequestException',
        481: 'TooManyRequestsException',
        482: 'ResourceNotFoundException',
        483: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          ' Starts an asynchronous job to detect medical concepts and link them to the SNOMED-CT ontology. Use the DescribeSNOMEDCTInferenceJob operation to track the status of a job. ',
        operationId: 'StartSNOMEDCTInferenceJob',
      },
    },
  )
