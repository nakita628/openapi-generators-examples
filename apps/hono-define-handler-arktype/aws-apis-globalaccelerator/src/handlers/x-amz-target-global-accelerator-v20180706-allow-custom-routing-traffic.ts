import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706AllowCustomRoutingTrafficHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706AllowCustomRoutingTrafficHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.AllowCustomRoutingTraffic',
  postXAmzTargetGlobalAcceleratorV20180706AllowCustomRoutingTrafficHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
