import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630ListTapesHandler } from '../routes'

export const xAmzTargetStorageGateway20130630ListTapesHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.ListTapes',
  postXAmzTargetStorageGateway20130630ListTapesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
