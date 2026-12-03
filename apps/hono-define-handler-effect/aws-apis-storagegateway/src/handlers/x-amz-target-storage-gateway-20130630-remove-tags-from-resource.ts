import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630RemoveTagsFromResourceHandler } from '../routes'

export const xAmzTargetStorageGateway20130630RemoveTagsFromResourceHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.RemoveTagsFromResource',
  postXAmzTargetStorageGateway20130630RemoveTagsFromResourceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
