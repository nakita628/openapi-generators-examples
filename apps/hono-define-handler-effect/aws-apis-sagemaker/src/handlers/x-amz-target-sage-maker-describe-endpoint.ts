import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeEndpointHandler } from '../routes'

export const xAmzTargetSageMakerDescribeEndpointHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeEndpoint',
  postXAmzTargetSageMakerDescribeEndpointHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
