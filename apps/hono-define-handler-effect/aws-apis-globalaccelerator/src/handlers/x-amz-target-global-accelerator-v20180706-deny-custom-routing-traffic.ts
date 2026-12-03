import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706DenyCustomRoutingTrafficHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706DenyCustomRoutingTrafficHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.DenyCustomRoutingTraffic',
  postXAmzTargetGlobalAcceleratorV20180706DenyCustomRoutingTrafficHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
