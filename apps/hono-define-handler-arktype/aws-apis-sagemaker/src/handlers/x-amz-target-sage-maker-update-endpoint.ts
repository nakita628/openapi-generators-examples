import { Hono } from 'hono'
import { postXAmzTargetSageMakerUpdateEndpointHandler } from '../routes'

export const xAmzTargetSageMakerUpdateEndpointHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateEndpoint',
  postXAmzTargetSageMakerUpdateEndpointHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
