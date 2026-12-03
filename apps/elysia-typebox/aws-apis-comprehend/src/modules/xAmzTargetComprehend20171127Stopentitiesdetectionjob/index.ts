import { Elysia } from 'elysia'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  JobIdSchema,
  JobNotFoundExceptionSchema,
  JobStatusSchema,
  StopEntitiesDetectionJobRequestSchema,
  StopEntitiesDetectionJobResponseSchema,
} from '../../components/schemas'
import { XAmzTargetComprehend20171127StopentitiesdetectionjobModel } from './model'

export const xAmzTargetComprehend20171127Stopentitiesdetectionjob = new Elysia()
  .model({
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    JobId: JobIdSchema,
    JobNotFoundException: JobNotFoundExceptionSchema,
    JobStatus: JobStatusSchema,
    StopEntitiesDetectionJobRequest: StopEntitiesDetectionJobRequestSchema,
    StopEntitiesDetectionJobResponse: StopEntitiesDetectionJobResponseSchema,
  })
  .post('/#X-Amz-Target=Comprehend_20171127.StopEntitiesDetectionJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetComprehend20171127StopentitiesdetectionjobModel.StopEntitiesDetectionJobHeaders,
    body: 'StopEntitiesDetectionJobRequest',
    response: {
      200: 'StopEntitiesDetectionJobResponse',
      480: 'InvalidRequestException',
      481: 'JobNotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Stops an entities detection job in progress.</p> <p>If the job state is <code>IN_PROGRESS</code> the job is marked for termination and put into the <code>STOP_REQUESTED</code> state. If the job completes before it can be stopped, it is put into the <code>COMPLETED</code> state; otherwise the job is stopped and put into the <code>STOPPED</code> state.</p> <p>If the job is in the <code>COMPLETED</code> or <code>FAILED</code> state when you call the <code>StopDominantLanguageDetectionJob</code> operation, the operation returns a 400 Internal Request Exception. </p> <p>When a job is stopped, any documents already processed are written to the output location.</p>',
      operationId: 'StopEntitiesDetectionJob',
    },
  })
