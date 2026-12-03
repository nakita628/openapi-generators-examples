import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDeleteDeliveryChannelHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDeleteDeliveryChannelHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteDeliveryChannel',
  postXAmzTargetStarlingDoveServiceDeleteDeliveryChannelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
