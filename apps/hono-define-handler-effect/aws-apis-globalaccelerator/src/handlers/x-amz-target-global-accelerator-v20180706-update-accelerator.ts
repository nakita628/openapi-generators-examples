import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAccelerator',
  postXAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
