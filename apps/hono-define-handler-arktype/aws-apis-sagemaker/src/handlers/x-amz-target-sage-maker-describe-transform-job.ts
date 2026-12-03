import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeTransformJobHandler } from '../routes'

export const xAmzTargetSageMakerDescribeTransformJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeTransformJob',
  postXAmzTargetSageMakerDescribeTransformJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
