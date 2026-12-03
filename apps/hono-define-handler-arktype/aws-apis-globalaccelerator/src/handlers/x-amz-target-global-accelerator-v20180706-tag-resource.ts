import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706TagResourceHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.TagResource',
  postXAmzTargetGlobalAcceleratorV20180706TagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
