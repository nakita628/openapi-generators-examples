import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706CreateAcceleratorHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706CreateAcceleratorHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.CreateAccelerator',
  postXAmzTargetGlobalAcceleratorV20180706CreateAcceleratorHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
