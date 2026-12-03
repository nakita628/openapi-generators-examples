import { Elysia, t } from 'elysia'
import {
  AutoMLJobNameSchema,
  ResourceNotFoundSchema,
  StopAutoMLJobRequestSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerStopautomljobModel } from './model'

export const xAmzTargetSagemakerStopautomljob = new Elysia()
  .model({
    AutoMLJobName: AutoMLJobNameSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    StopAutoMLJobRequest: StopAutoMLJobRequestSchema,
  })
  .post('/#X-Amz-Target=SageMaker.StopAutoMLJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerStopautomljobModel.StopAutoMLJobHeaders,
    body: 'StopAutoMLJobRequest',
    response: { 200: t.Void(), 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: 'A method for forcing a running job to shut down.',
      operationId: 'StopAutoMLJob',
    },
  })
