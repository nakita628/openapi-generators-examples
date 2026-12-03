import { Elysia, t } from 'elysia'
import {
  ProcessingJobNameSchema,
  ResourceNotFoundSchema,
  StopProcessingJobRequestSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerStopprocessingjobModel } from './model'

export const xAmzTargetSagemakerStopprocessingjob = new Elysia()
  .model({
    ProcessingJobName: ProcessingJobNameSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    StopProcessingJobRequest: StopProcessingJobRequestSchema,
  })
  .post('/#X-Amz-Target=SageMaker.StopProcessingJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerStopprocessingjobModel.StopProcessingJobHeaders,
    body: 'StopProcessingJobRequest',
    response: { 200: t.Void(), 480: 'ResourceNotFound' },
    detail: { tags: [], description: 'Stops a processing job.', operationId: 'StopProcessingJob' },
  })
