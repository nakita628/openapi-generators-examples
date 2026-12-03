import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630DeleteTapeHandler } from '../routes'

export const xAmzTargetStorageGateway20130630DeleteTapeHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DeleteTape',
  postXAmzTargetStorageGateway20130630DeleteTapeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
