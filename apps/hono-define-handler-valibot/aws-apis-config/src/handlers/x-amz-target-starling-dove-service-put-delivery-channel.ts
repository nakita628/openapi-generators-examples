import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServicePutDeliveryChannelHandler } from '../routes'

export const xAmzTargetStarlingDoveServicePutDeliveryChannelHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutDeliveryChannel',
  postXAmzTargetStarlingDoveServicePutDeliveryChannelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
