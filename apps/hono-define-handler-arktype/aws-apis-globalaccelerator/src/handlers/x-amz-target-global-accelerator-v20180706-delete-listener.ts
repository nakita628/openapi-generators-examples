import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706DeleteListenerHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706DeleteListenerHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.DeleteListener',
  postXAmzTargetGlobalAcceleratorV20180706DeleteListenerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
