import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingListenerHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingListenerHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingListener',
    postXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingListenerHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
