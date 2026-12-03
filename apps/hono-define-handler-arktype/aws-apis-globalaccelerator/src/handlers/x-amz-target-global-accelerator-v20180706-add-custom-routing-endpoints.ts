import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706AddCustomRoutingEndpointsHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706AddCustomRoutingEndpointsHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.AddCustomRoutingEndpoints',
  postXAmzTargetGlobalAcceleratorV20180706AddCustomRoutingEndpointsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
