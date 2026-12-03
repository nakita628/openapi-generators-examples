import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateEndpointConfigHandler } from '../routes'

export const xAmzTargetSageMakerCreateEndpointConfigHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateEndpointConfig',
  postXAmzTargetSageMakerCreateEndpointConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
