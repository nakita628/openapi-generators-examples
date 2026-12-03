import { Hono } from 'hono'
import { postXAmzTargetSageMakerStopProcessingJobHandler } from '../routes'

export const xAmzTargetSageMakerStopProcessingJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StopProcessingJob',
  postXAmzTargetSageMakerStopProcessingJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
