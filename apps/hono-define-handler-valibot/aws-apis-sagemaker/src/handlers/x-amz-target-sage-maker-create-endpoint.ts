import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateEndpointHandler } from '../routes'

export const xAmzTargetSageMakerCreateEndpointHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateEndpoint',
  postXAmzTargetSageMakerCreateEndpointHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
