import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706CreateEndpointGroupHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706CreateEndpointGroupHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.CreateEndpointGroup',
  postXAmzTargetGlobalAcceleratorV20180706CreateEndpointGroupHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
