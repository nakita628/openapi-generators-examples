import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAccelerator',
  postXAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
