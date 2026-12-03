import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingListenerHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingListenerHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingListener',
    postXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingListenerHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
