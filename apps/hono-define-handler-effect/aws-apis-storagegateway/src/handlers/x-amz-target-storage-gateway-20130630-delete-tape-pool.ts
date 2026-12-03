import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630DeleteTapePoolHandler } from '../routes'

export const xAmzTargetStorageGateway20130630DeleteTapePoolHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DeleteTapePool',
  postXAmzTargetStorageGateway20130630DeleteTapePoolHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
