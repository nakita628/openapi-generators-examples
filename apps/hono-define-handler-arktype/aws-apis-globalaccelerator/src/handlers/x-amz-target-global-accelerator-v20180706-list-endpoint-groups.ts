import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706ListEndpointGroupsHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706ListEndpointGroupsHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.ListEndpointGroups',
  postXAmzTargetGlobalAcceleratorV20180706ListEndpointGroupsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
