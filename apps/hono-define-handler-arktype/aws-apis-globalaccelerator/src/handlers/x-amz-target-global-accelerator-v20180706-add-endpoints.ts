import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706AddEndpointsHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706AddEndpointsHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.AddEndpoints',
  postXAmzTargetGlobalAcceleratorV20180706AddEndpointsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
