import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630CancelArchivalHandler } from '../routes'

export const xAmzTargetStorageGateway20130630CancelArchivalHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.CancelArchival',
  postXAmzTargetStorageGateway20130630CancelArchivalHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
