import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706ListAcceleratorsHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706ListAcceleratorsHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.ListAccelerators',
  postXAmzTargetGlobalAcceleratorV20180706ListAcceleratorsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
