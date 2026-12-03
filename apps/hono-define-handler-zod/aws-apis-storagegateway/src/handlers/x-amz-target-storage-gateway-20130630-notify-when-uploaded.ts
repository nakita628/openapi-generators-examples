import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630NotifyWhenUploadedHandler } from '../routes'

export const xAmzTargetStorageGateway20130630NotifyWhenUploadedHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.NotifyWhenUploaded',
  postXAmzTargetStorageGateway20130630NotifyWhenUploadedHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
