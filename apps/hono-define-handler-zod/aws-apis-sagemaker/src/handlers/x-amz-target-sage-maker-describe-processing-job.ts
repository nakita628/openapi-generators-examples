import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeProcessingJobHandler } from '../routes'

export const xAmzTargetSageMakerDescribeProcessingJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeProcessingJob',
  postXAmzTargetSageMakerDescribeProcessingJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
