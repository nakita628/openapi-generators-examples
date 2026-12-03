import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416VerifyTrustHandler } from '../routes'

export const xAmzTargetDirectoryService20150416VerifyTrustHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.VerifyTrust',
  postXAmzTargetDirectoryService20150416VerifyTrustHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
