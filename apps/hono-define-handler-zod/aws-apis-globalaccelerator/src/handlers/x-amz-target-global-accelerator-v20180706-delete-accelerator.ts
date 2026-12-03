import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706DeleteAcceleratorHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706DeleteAcceleratorHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.DeleteAccelerator',
  postXAmzTargetGlobalAcceleratorV20180706DeleteAcceleratorHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
