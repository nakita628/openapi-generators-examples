import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416UpdateTrustHandler } from '../routes'

export const xAmzTargetDirectoryService20150416UpdateTrustHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.UpdateTrust',
  postXAmzTargetDirectoryService20150416UpdateTrustHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
