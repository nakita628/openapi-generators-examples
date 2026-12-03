import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630SetSMBGuestPasswordHandler } from '../routes'

export const xAmzTargetStorageGateway20130630SetSmbGuestPasswordHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.SetSMBGuestPassword',
  postXAmzTargetStorageGateway20130630SetSMBGuestPasswordHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
