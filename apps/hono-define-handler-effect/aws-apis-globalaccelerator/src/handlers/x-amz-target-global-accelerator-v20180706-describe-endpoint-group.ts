import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706DescribeEndpointGroupHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706DescribeEndpointGroupHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeEndpointGroup',
  postXAmzTargetGlobalAcceleratorV20180706DescribeEndpointGroupHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
