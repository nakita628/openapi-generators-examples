import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706RemoveCustomRoutingEndpointsHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706RemoveCustomRoutingEndpointsHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.RemoveCustomRoutingEndpoints',
    postXAmzTargetGlobalAcceleratorV20180706RemoveCustomRoutingEndpointsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
