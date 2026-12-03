import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706AdvertiseByoipCidrHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706AdvertiseByoipCidrHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.AdvertiseByoipCidr',
  postXAmzTargetGlobalAcceleratorV20180706AdvertiseByoipCidrHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
