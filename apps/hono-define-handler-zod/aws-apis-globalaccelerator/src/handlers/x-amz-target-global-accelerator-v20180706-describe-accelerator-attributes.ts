import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorAttributesHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorAttributesHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAcceleratorAttributes',
    postXAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorAttributesHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
