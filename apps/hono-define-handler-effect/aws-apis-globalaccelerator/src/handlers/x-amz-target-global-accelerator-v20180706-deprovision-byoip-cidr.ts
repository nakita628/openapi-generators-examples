import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706DeprovisionByoipCidrHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706DeprovisionByoipCidrHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.DeprovisionByoipCidr',
  postXAmzTargetGlobalAcceleratorV20180706DeprovisionByoipCidrHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
