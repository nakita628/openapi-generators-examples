import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeHubHandler } from '../routes'

export const xAmzTargetSageMakerDescribeHubHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeHub',
  postXAmzTargetSageMakerDescribeHubHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
