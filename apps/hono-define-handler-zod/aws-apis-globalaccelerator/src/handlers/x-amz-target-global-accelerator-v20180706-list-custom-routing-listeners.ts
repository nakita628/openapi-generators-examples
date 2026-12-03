import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingListenersHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706ListCustomRoutingListenersHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingListeners',
    postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingListenersHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
