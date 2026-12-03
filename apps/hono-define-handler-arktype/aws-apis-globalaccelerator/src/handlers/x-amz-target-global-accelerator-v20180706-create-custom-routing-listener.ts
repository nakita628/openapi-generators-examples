import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingListenerHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingListenerHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingListener',
    postXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingListenerHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
