import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeEndpointConfigHandler } from '../routes'

export const xAmzTargetSageMakerDescribeEndpointConfigHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeEndpointConfig',
  postXAmzTargetSageMakerDescribeEndpointConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
