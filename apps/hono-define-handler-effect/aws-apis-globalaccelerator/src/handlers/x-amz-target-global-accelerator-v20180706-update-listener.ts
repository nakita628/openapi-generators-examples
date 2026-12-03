import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706UpdateListenerHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706UpdateListenerHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateListener',
  postXAmzTargetGlobalAcceleratorV20180706UpdateListenerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
