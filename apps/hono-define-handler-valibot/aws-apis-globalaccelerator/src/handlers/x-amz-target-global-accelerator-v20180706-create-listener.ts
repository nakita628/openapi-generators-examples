import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706CreateListenerHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706CreateListenerHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.CreateListener',
  postXAmzTargetGlobalAcceleratorV20180706CreateListenerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
