import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416CreateMicrosoftADHandler } from '../routes'

export const xAmzTargetDirectoryService20150416CreateMicrosoftAdHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.CreateMicrosoftAD',
  postXAmzTargetDirectoryService20150416CreateMicrosoftADHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
