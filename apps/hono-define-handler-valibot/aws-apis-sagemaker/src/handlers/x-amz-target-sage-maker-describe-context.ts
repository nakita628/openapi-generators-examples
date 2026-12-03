import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeContextHandler } from '../routes'

export const xAmzTargetSageMakerDescribeContextHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeContext',
  postXAmzTargetSageMakerDescribeContextHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
