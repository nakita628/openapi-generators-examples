import { Hono } from 'hono'
import { postXAmzTargetSpencerFrontendServiceBatchCheckLayerAvailabilityHandler } from '../routes'

export const xAmzTargetSpencerFrontendServiceBatchCheckLayerAvailabilityHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.BatchCheckLayerAvailability',
  postXAmzTargetSpencerFrontendServiceBatchCheckLayerAvailabilityHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
