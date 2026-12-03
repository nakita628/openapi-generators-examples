import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630AddWorkingStorageHandler } from '../routes'

export const xAmzTargetStorageGateway20130630AddWorkingStorageHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.AddWorkingStorage',
  postXAmzTargetStorageGateway20130630AddWorkingStorageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
