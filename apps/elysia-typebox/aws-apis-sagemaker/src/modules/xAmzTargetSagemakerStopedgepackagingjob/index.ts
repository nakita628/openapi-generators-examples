import { Elysia, t } from 'elysia'
import { EntityNameSchema, StopEdgePackagingJobRequestSchema } from '../../components/schemas'
import { XAmzTargetSagemakerStopedgepackagingjobModel } from './model'

export const xAmzTargetSagemakerStopedgepackagingjob = new Elysia()
  .model({
    EntityName: EntityNameSchema,
    StopEdgePackagingJobRequest: StopEdgePackagingJobRequestSchema,
  })
  .post('/#X-Amz-Target=SageMaker.StopEdgePackagingJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerStopedgepackagingjobModel.StopEdgePackagingJobHeaders,
    body: 'StopEdgePackagingJobRequest',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Request to stop an edge packaging job.',
      operationId: 'StopEdgePackagingJob',
    },
  })
