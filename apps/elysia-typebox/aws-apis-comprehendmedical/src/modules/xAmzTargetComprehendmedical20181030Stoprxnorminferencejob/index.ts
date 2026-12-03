import { Elysia } from 'elysia'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  JobIdSchema,
  ResourceNotFoundExceptionSchema,
  StopRxNormInferenceJobRequestSchema,
  StopRxNormInferenceJobResponseSchema,
} from '../../components/schemas'
import { XAmzTargetComprehendmedical20181030StoprxnorminferencejobModel } from './model'

export const xAmzTargetComprehendmedical20181030Stoprxnorminferencejob = new Elysia()
  .model({
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    JobId: JobIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StopRxNormInferenceJobRequest: StopRxNormInferenceJobRequestSchema,
    StopRxNormInferenceJobResponse: StopRxNormInferenceJobResponseSchema,
  })
  .post(
    '/#X-Amz-Target=ComprehendMedical_20181030.StopRxNormInferenceJob',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetComprehendmedical20181030StoprxnorminferencejobModel.StopRxNormInferenceJobHeaders,
      body: 'StopRxNormInferenceJobRequest',
      response: {
        200: 'StopRxNormInferenceJobResponse',
        480: 'InvalidRequestException',
        481: 'ResourceNotFoundException',
        482: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'Stops an InferRxNorm inference job in progress.',
        operationId: 'StopRxNormInferenceJob',
      },
    },
  )
