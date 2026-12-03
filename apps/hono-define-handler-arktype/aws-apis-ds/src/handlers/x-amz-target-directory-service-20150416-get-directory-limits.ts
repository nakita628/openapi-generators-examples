import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416GetDirectoryLimitsHandler } from '../routes'

export const xAmzTargetDirectoryService20150416GetDirectoryLimitsHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.GetDirectoryLimits',
  postXAmzTargetDirectoryService20150416GetDirectoryLimitsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
