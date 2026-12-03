import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630AddUploadBufferHandler } from '../routes'

export const xAmzTargetStorageGateway20130630AddUploadBufferHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.AddUploadBuffer',
  postXAmzTargetStorageGateway20130630AddUploadBufferHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
