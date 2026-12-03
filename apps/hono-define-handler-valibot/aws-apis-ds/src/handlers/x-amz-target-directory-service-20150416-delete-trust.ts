import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416DeleteTrustHandler } from '../routes'

export const xAmzTargetDirectoryService20150416DeleteTrustHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.DeleteTrust',
  postXAmzTargetDirectoryService20150416DeleteTrustHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
