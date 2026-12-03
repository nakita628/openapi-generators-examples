import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingAcceleratorHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingAcceleratorHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingAccelerator',
    postXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingAcceleratorHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
