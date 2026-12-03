import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeEdgePackagingJobHandler } from '../routes'

export const xAmzTargetSageMakerDescribeEdgePackagingJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeEdgePackagingJob',
  postXAmzTargetSageMakerDescribeEdgePackagingJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
