import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingEndpointGroupsHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706ListCustomRoutingEndpointGroupsHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingEndpointGroups',
    postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingEndpointGroupsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
