import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorAttributesHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorAttributesHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateCustomRoutingAcceleratorAttributes',
    postXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorAttributesHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
