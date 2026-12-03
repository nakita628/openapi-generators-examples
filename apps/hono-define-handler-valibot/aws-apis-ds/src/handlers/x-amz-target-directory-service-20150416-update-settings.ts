import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416UpdateSettingsHandler } from '../routes'

export const xAmzTargetDirectoryService20150416UpdateSettingsHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.UpdateSettings',
  postXAmzTargetDirectoryService20150416UpdateSettingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
