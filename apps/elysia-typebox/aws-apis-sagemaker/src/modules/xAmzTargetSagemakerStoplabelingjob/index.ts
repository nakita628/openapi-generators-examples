import { Elysia, t } from 'elysia'
import {
  LabelingJobNameSchema,
  ResourceNotFoundSchema,
  StopLabelingJobRequestSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerStoplabelingjobModel } from './model'

export const xAmzTargetSagemakerStoplabelingjob = new Elysia()
  .model({
    LabelingJobName: LabelingJobNameSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    StopLabelingJobRequest: StopLabelingJobRequestSchema,
  })
  .post('/#X-Amz-Target=SageMaker.StopLabelingJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerStoplabelingjobModel.StopLabelingJobHeaders,
    body: 'StopLabelingJobRequest',
    response: { 200: t.Void(), 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description:
        'Stops a running labeling job. A job that is stopped cannot be restarted. Any results obtained before the job is stopped are placed in the Amazon S3 output bucket.',
      operationId: 'StopLabelingJob',
    },
  })
