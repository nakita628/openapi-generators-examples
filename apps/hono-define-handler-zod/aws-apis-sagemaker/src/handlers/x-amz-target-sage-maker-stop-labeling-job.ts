import { Hono } from 'hono'
import { postXAmzTargetSageMakerStopLabelingJobHandler } from '../routes'

export const xAmzTargetSageMakerStopLabelingJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StopLabelingJob',
  postXAmzTargetSageMakerStopLabelingJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
