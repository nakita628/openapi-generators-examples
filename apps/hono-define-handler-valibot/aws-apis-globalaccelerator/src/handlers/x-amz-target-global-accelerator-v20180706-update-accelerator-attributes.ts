import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorAttributesHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorAttributesHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.UpdateAcceleratorAttributes',
    postXAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorAttributesHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
