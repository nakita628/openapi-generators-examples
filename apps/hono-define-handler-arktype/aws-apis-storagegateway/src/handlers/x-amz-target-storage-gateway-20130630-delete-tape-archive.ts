import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630DeleteTapeArchiveHandler } from '../routes'

export const xAmzTargetStorageGateway20130630DeleteTapeArchiveHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DeleteTapeArchive',
  postXAmzTargetStorageGateway20130630DeleteTapeArchiveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
