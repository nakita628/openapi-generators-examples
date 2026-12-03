import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeCustomRoutingAccelerator',
    postXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
