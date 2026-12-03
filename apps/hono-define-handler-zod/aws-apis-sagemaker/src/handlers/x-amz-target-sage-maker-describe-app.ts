import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeAppHandler } from '../routes'

export const xAmzTargetSageMakerDescribeAppHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeApp',
  postXAmzTargetSageMakerDescribeAppHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
