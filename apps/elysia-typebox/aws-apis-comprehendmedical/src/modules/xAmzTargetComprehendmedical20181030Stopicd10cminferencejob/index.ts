import { Elysia } from 'elysia'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  JobIdSchema,
  ResourceNotFoundExceptionSchema,
  StopICD10CMInferenceJobRequestSchema,
  StopICD10CMInferenceJobResponseSchema,
} from '../../components/schemas'
import { XAmzTargetComprehendmedical20181030Stopicd10cminferencejobModel } from './model'

export const xAmzTargetComprehendmedical20181030Stopicd10cminferencejob = new Elysia()
  .model({
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    JobId: JobIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StopICD10CMInferenceJobRequest: StopICD10CMInferenceJobRequestSchema,
    StopICD10CMInferenceJobResponse: StopICD10CMInferenceJobResponseSchema,
  })
  .post(
    '/#X-Amz-Target=ComprehendMedical_20181030.StopICD10CMInferenceJob',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetComprehendmedical20181030Stopicd10cminferencejobModel.StopICD10CMInferenceJobHeaders,
      body: 'StopICD10CMInferenceJobRequest',
      response: {
        200: 'StopICD10CMInferenceJobResponse',
        480: 'InvalidRequestException',
        481: 'ResourceNotFoundException',
        482: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'Stops an InferICD10CM inference job in progress.',
        operationId: 'StopICD10CMInferenceJob',
      },
    },
  )
