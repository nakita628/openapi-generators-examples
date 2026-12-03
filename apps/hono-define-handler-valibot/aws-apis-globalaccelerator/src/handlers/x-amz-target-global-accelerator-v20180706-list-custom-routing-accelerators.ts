import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingAcceleratorsHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706ListCustomRoutingAcceleratorsHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingAccelerators',
    postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingAcceleratorsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
