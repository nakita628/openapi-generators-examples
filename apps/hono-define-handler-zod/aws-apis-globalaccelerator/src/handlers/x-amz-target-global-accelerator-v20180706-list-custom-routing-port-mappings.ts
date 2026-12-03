import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappings',
    postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
