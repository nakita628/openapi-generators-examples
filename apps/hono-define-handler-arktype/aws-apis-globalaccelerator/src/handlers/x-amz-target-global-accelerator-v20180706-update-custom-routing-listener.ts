import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingListenerHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingListenerHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingListener',
    postXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingListenerHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
