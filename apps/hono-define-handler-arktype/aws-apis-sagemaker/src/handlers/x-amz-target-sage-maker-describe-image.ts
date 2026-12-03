import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeImageHandler } from '../routes'

export const xAmzTargetSageMakerDescribeImageHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeImage',
  postXAmzTargetSageMakerDescribeImageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
