import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630ListLocalDisksHandler } from '../routes'

export const xAmzTargetStorageGateway20130630ListLocalDisksHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.ListLocalDisks',
  postXAmzTargetStorageGateway20130630ListLocalDisksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
