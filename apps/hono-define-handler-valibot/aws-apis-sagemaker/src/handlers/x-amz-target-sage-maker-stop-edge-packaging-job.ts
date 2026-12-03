import { Hono } from 'hono'
import { postXAmzTargetSageMakerStopEdgePackagingJobHandler } from '../routes'

export const xAmzTargetSageMakerStopEdgePackagingJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StopEdgePackagingJob',
  postXAmzTargetSageMakerStopEdgePackagingJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
