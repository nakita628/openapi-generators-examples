import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706UntagResourceHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.UntagResource',
  postXAmzTargetGlobalAcceleratorV20180706UntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
