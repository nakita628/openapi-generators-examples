import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateEdgePackagingJobHandler } from '../routes'

export const xAmzTargetSageMakerCreateEdgePackagingJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateEdgePackagingJob',
  postXAmzTargetSageMakerCreateEdgePackagingJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
