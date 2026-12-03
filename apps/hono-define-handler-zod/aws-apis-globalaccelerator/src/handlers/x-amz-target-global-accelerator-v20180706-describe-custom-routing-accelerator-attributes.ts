import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorAttributesHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorAttributesHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAcceleratorAttributes',
    postXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorAttributesHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
