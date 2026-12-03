import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingEndpointGroupHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingEndpointGroupHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingEndpointGroup',
    postXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingEndpointGroupHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
