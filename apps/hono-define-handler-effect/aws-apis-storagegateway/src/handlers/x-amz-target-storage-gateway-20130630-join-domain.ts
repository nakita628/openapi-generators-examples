import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630JoinDomainHandler } from '../routes'

export const xAmzTargetStorageGateway20130630JoinDomainHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.JoinDomain',
  postXAmzTargetStorageGateway20130630JoinDomainHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
