import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416EnableClientAuthenticationHandler } from '../routes'

export const xAmzTargetDirectoryService20150416EnableClientAuthenticationHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.EnableClientAuthentication',
  postXAmzTargetDirectoryService20150416EnableClientAuthenticationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
