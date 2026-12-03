import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630ListTapePoolsHandler } from '../routes'

export const xAmzTargetStorageGateway20130630ListTapePoolsHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.ListTapePools',
  postXAmzTargetStorageGateway20130630ListTapePoolsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
