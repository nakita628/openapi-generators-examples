import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDescribeDeliveryChannelsHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDescribeDeliveryChannelsHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DescribeDeliveryChannels',
  postXAmzTargetStarlingDoveServiceDescribeDeliveryChannelsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
