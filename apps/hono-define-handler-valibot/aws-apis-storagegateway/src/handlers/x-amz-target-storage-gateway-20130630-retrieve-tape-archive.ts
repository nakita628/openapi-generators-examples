import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630RetrieveTapeArchiveHandler } from '../routes'

export const xAmzTargetStorageGateway20130630RetrieveTapeArchiveHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.RetrieveTapeArchive',
  postXAmzTargetStorageGateway20130630RetrieveTapeArchiveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
