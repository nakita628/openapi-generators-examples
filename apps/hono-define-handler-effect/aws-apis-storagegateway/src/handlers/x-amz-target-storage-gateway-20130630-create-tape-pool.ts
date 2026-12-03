import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630CreateTapePoolHandler } from '../routes'

export const xAmzTargetStorageGateway20130630CreateTapePoolHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.CreateTapePool',
  postXAmzTargetStorageGateway20130630CreateTapePoolHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
