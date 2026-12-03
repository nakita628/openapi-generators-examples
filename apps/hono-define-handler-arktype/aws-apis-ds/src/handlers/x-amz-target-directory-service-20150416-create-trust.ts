import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416CreateTrustHandler } from '../routes'

export const xAmzTargetDirectoryService20150416CreateTrustHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.CreateTrust',
  postXAmzTargetDirectoryService20150416CreateTrustHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
