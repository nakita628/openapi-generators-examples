import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630AddTagsToResourceHandler } from '../routes'

export const xAmzTargetStorageGateway20130630AddTagsToResourceHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.AddTagsToResource',
  postXAmzTargetStorageGateway20130630AddTagsToResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
