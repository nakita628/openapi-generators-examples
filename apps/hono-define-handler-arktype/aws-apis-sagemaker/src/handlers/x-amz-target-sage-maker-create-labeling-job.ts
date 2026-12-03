import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateLabelingJobHandler } from '../routes'

export const xAmzTargetSageMakerCreateLabelingJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateLabelingJob',
  postXAmzTargetSageMakerCreateLabelingJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
