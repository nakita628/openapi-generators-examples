import { Hono } from 'hono'
import { postXAmzTargetEC2WindowsBarleyServiceListTagsForResourceHandler } from '../routes'

export const xAmzTargetEc2WindowsBarleyServiceListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.ListTagsForResource',
  postXAmzTargetEC2WindowsBarleyServiceListTagsForResourceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
