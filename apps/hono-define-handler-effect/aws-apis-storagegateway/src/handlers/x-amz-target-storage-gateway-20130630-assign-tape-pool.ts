import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630AssignTapePoolHandler } from '../routes'

export const xAmzTargetStorageGateway20130630AssignTapePoolHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.AssignTapePool',
  postXAmzTargetStorageGateway20130630AssignTapePoolHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
