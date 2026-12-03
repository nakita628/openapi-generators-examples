import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteEndpointConfigHandler } from '../routes'

export const xAmzTargetSageMakerDeleteEndpointConfigHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteEndpointConfig',
  postXAmzTargetSageMakerDeleteEndpointConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
