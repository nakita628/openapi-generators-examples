import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416DescribeDomainControllersHandler } from '../routes'

export const xAmzTargetDirectoryService20150416DescribeDomainControllersHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.DescribeDomainControllers',
  postXAmzTargetDirectoryService20150416DescribeDomainControllersHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
