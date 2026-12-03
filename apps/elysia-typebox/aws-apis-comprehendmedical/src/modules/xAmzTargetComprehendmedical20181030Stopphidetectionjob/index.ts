import { Elysia } from 'elysia'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  JobIdSchema,
  ResourceNotFoundExceptionSchema,
  StopPHIDetectionJobRequestSchema,
  StopPHIDetectionJobResponseSchema,
} from '../../components/schemas'
import { XAmzTargetComprehendmedical20181030StopphidetectionjobModel } from './model'

export const xAmzTargetComprehendmedical20181030Stopphidetectionjob = new Elysia()
  .model({
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    JobId: JobIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StopPHIDetectionJobRequest: StopPHIDetectionJobRequestSchema,
    StopPHIDetectionJobResponse: StopPHIDetectionJobResponseSchema,
  })
  .post(
    '/#X-Amz-Target=ComprehendMedical_20181030.StopPHIDetectionJob',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetComprehendmedical20181030StopphidetectionjobModel.StopPHIDetectionJobHeaders,
      body: 'StopPHIDetectionJobRequest',
      response: {
        200: 'StopPHIDetectionJobResponse',
        480: 'InvalidRequestException',
        481: 'ResourceNotFoundException',
        482: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'Stops a protected health information (PHI) detection job in progress.',
        operationId: 'StopPHIDetectionJob',
      },
    },
  )
