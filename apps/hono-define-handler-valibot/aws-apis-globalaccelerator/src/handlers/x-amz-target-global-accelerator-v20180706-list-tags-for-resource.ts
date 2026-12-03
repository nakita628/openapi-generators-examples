import { Hono } from 'hono'
import { postXAmzTargetGlobalAcceleratorV20180706ListTagsForResourceHandler } from '../routes'

export const xAmzTargetGlobalAcceleratorV20180706ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.ListTagsForResource',
  postXAmzTargetGlobalAcceleratorV20180706ListTagsForResourceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
