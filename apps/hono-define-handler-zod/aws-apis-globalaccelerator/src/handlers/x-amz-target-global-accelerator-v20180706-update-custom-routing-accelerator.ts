import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAccelerator',
    postXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
