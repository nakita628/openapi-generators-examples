import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingEndpointGroupHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingEndpointGroupHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.DeleteCustomRoutingEndpointGroup',
    postXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingEndpointGroupHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
