import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706DeleteEndpointGroupHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706DeleteEndpointGroupHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.DeleteEndpointGroup',
  postXAmzTargetGlobalAcceleratorV20180706DeleteEndpointGroupHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
