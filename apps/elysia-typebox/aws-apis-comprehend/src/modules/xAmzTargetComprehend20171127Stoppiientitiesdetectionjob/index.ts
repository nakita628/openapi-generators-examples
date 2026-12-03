import { Elysia } from 'elysia'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  JobIdSchema,
  JobNotFoundExceptionSchema,
  JobStatusSchema,
  StopPiiEntitiesDetectionJobRequestSchema,
  StopPiiEntitiesDetectionJobResponseSchema,
} from '../../components/schemas'
import { XAmzTargetComprehend20171127StoppiientitiesdetectionjobModel } from './model'

export const xAmzTargetComprehend20171127Stoppiientitiesdetectionjob = new Elysia()
  .model({
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    JobId: JobIdSchema,
    JobNotFoundException: JobNotFoundExceptionSchema,
    JobStatus: JobStatusSchema,
    StopPiiEntitiesDetectionJobRequest: StopPiiEntitiesDetectionJobRequestSchema,
    StopPiiEntitiesDetectionJobResponse: StopPiiEntitiesDetectionJobResponseSchema,
  })
  .post(
    '/#X-Amz-Target=Comprehend_20171127.StopPiiEntitiesDetectionJob',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetComprehend20171127StoppiientitiesdetectionjobModel.StopPiiEntitiesDetectionJobHeaders,
      body: 'StopPiiEntitiesDetectionJobRequest',
      response: {
        200: 'StopPiiEntitiesDetectionJobResponse',
        480: 'InvalidRequestException',
        481: 'JobNotFoundException',
        482: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'Stops a PII entities detection job in progress.',
        operationId: 'StopPiiEntitiesDetectionJob',
      },
    },
  )
