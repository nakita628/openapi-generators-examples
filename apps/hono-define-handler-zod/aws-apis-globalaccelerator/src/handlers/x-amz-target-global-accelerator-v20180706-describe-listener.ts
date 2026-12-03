import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706DescribeListenerHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706DescribeListenerHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeListener',
  postXAmzTargetGlobalAcceleratorV20180706DescribeListenerHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
