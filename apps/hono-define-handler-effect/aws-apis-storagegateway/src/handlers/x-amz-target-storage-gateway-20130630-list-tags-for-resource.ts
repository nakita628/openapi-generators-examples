import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630ListTagsForResourceHandler } from '../routes'

export const xAmzTargetStorageGateway20130630ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.ListTagsForResource',
  postXAmzTargetStorageGateway20130630ListTagsForResourceHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
