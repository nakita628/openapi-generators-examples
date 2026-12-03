import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingAcceleratorHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingAcceleratorHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingAccelerator',
    postXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingAcceleratorHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
