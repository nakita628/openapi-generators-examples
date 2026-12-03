import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706WithdrawByoipCidrHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706WithdrawByoipCidrHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.WithdrawByoipCidr',
  postXAmzTargetGlobalAcceleratorV20180706WithdrawByoipCidrHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
