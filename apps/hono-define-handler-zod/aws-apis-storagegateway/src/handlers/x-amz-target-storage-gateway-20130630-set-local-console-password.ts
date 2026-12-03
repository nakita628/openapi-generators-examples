import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630SetLocalConsolePasswordHandler } from '../routes'

export const xAmzTargetStorageGateway20130630SetLocalConsolePasswordHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.SetLocalConsolePassword',
  postXAmzTargetStorageGateway20130630SetLocalConsolePasswordHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
