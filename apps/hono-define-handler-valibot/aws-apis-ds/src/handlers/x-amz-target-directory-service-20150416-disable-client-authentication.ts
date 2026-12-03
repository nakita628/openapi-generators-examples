import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416DisableClientAuthenticationHandler } from '../routes'

export const xAmzTargetDirectoryService20150416DisableClientAuthenticationHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.DisableClientAuthentication',
  postXAmzTargetDirectoryService20150416DisableClientAuthenticationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
