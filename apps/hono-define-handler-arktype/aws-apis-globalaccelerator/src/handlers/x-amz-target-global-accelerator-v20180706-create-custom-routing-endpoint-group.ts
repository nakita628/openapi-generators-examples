import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingEndpointGroupHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingEndpointGroupHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingEndpointGroup',
    postXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingEndpointGroupHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
