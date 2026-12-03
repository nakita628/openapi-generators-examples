import { Hono } from 'hono'
import { postXAmzTargetSageMakerUpdateEndpointWeightsAndCapacitiesHandler } from '../routes'

export const xAmzTargetSageMakerUpdateEndpointWeightsAndCapacitiesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateEndpointWeightsAndCapacities',
  postXAmzTargetSageMakerUpdateEndpointWeightsAndCapacitiesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
