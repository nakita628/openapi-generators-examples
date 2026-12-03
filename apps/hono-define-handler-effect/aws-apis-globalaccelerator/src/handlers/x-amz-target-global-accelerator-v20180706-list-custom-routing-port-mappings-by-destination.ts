import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsByDestinationHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsByDestinationHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappingsByDestination',
    postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsByDestinationHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
