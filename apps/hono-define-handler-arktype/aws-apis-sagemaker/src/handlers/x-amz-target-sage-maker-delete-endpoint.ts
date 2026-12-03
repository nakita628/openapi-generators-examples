import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteEndpointHandler } from '../routes'

export const xAmzTargetSageMakerDeleteEndpointHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteEndpoint',
  postXAmzTargetSageMakerDeleteEndpointHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
