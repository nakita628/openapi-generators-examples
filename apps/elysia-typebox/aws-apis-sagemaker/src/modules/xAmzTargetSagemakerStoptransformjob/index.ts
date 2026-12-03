import { Elysia, t } from 'elysia'
import {
  ResourceNotFoundSchema,
  StopTransformJobRequestSchema,
  TransformJobNameSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerStoptransformjobModel } from './model'

export const xAmzTargetSagemakerStoptransformjob = new Elysia()
  .model({
    ResourceNotFound: ResourceNotFoundSchema,
    StopTransformJobRequest: StopTransformJobRequestSchema,
    TransformJobName: TransformJobNameSchema,
  })
  .post('/#X-Amz-Target=SageMaker.StopTransformJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerStoptransformjobModel.StopTransformJobHeaders,
    body: 'StopTransformJobRequest',
    response: { 200: t.Void(), 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description:
        "<p>Stops a batch transform job.</p> <p>When Amazon SageMaker receives a <code>StopTransformJob</code> request, the status of the job changes to <code>Stopping</code>. After Amazon SageMaker stops the job, the status is set to <code>Stopped</code>. When you stop a batch transform job before it is completed, Amazon SageMaker doesn't store the job's output in Amazon S3.</p>",
      operationId: 'StopTransformJob',
    },
  })
