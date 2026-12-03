import { Hono } from 'hono'
import { postXAmzTargetSageMakerListEndpointsHandler } from '../routes'

export const xAmzTargetSageMakerListEndpointsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListEndpoints',
  postXAmzTargetSageMakerListEndpointsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
