import { Elysia } from 'elysia'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  JobIdSchema,
  JobNotFoundExceptionSchema,
  JobStatusSchema,
  StopEventsDetectionJobRequestSchema,
  StopEventsDetectionJobResponseSchema,
} from '../../components/schemas'
import { XAmzTargetComprehend20171127StopeventsdetectionjobModel } from './model'

export const xAmzTargetComprehend20171127Stopeventsdetectionjob = new Elysia()
  .model({
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    JobId: JobIdSchema,
    JobNotFoundException: JobNotFoundExceptionSchema,
    JobStatus: JobStatusSchema,
    StopEventsDetectionJobRequest: StopEventsDetectionJobRequestSchema,
    StopEventsDetectionJobResponse: StopEventsDetectionJobResponseSchema,
  })
  .post('/#X-Amz-Target=Comprehend_20171127.StopEventsDetectionJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetComprehend20171127StopeventsdetectionjobModel.StopEventsDetectionJobHeaders,
    body: 'StopEventsDetectionJobRequest',
    response: {
      200: 'StopEventsDetectionJobResponse',
      480: 'InvalidRequestException',
      481: 'JobNotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Stops an events detection job in progress.',
      operationId: 'StopEventsDetectionJob',
    },
  })
