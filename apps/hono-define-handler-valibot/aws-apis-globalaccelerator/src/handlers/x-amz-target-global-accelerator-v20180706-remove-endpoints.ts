import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706RemoveEndpointsHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706RemoveEndpointsHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.RemoveEndpoints',
  postXAmzTargetGlobalAcceleratorV20180706RemoveEndpointsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
