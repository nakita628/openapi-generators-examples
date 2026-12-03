import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706ProvisionByoipCidrHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706ProvisionByoipCidrHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.ProvisionByoipCidr',
  postXAmzTargetGlobalAcceleratorV20180706ProvisionByoipCidrHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
