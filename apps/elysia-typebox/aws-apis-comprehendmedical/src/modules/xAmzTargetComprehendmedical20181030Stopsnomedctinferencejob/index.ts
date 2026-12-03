import { Elysia } from 'elysia'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  JobIdSchema,
  ResourceNotFoundExceptionSchema,
  StopSNOMEDCTInferenceJobRequestSchema,
  StopSNOMEDCTInferenceJobResponseSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComprehendmedical20181030StopsnomedctinferencejobModel } from './model'

export const xAmzTargetComprehendmedical20181030Stopsnomedctinferencejob = new Elysia()
  .model({
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    JobId: JobIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StopSNOMEDCTInferenceJobRequest: StopSNOMEDCTInferenceJobRequestSchema,
    StopSNOMEDCTInferenceJobResponse: StopSNOMEDCTInferenceJobResponseSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=ComprehendMedical_20181030.StopSNOMEDCTInferenceJob',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetComprehendmedical20181030StopsnomedctinferencejobModel.StopSNOMEDCTInferenceJobHeaders,
      body: 'StopSNOMEDCTInferenceJobRequest',
      response: {
        200: 'StopSNOMEDCTInferenceJobResponse',
        480: 'InvalidRequestException',
        481: 'ResourceNotFoundException',
        482: 'TooManyRequestsException',
        483: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: ' Stops an InferSNOMEDCT inference job in progress. ',
        operationId: 'StopSNOMEDCTInferenceJob',
      },
    },
  )
