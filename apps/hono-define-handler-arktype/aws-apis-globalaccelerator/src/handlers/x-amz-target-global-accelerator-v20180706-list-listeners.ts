import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706ListListenersHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706ListListenersHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.ListListeners',
  postXAmzTargetGlobalAcceleratorV20180706ListListenersHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
