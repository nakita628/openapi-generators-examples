import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706ListByoipCidrsHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706ListByoipCidrsHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.ListByoipCidrs',
  postXAmzTargetGlobalAcceleratorV20180706ListByoipCidrsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
