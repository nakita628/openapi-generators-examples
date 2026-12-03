import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeActionHandler } from '../routes'

export const xAmzTargetSageMakerDescribeActionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeAction',
  postXAmzTargetSageMakerDescribeActionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
