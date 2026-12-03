import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateProcessingJobHandler } from '../routes'

export const xAmzTargetSageMakerCreateProcessingJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateProcessingJob',
  postXAmzTargetSageMakerCreateProcessingJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
