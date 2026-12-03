import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDescribeDeliveryChannelStatusHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDescribeDeliveryChannelStatusHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DescribeDeliveryChannelStatus',
  postXAmzTargetStarlingDoveServiceDescribeDeliveryChannelStatusHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
