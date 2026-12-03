import { Hono } from 'hono'
import { postXAmzTargetSageMakerListEndpointConfigsHandler } from '../routes'

export const xAmzTargetSageMakerListEndpointConfigsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListEndpointConfigs',
  postXAmzTargetSageMakerListEndpointConfigsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
