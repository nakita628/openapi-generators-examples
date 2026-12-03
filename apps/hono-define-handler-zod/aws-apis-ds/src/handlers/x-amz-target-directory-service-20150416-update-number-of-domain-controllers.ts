import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416UpdateNumberOfDomainControllersHandler } from '../routes'

export const xAmzTargetDirectoryService20150416UpdateNumberOfDomainControllersHandler =
  new Hono().post(
    '/#X-Amz-Target=DirectoryService_20150416.UpdateNumberOfDomainControllers',
    postXAmzTargetDirectoryService20150416UpdateNumberOfDomainControllersHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
