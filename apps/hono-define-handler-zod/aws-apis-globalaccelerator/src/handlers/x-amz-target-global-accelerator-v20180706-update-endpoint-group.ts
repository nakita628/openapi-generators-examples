import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706UpdateEndpointGroupHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706UpdateEndpointGroupHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateEndpointGroup',
  postXAmzTargetGlobalAcceleratorV20180706UpdateEndpointGroupHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
