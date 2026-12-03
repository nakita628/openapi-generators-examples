import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416ListIpRoutesHandler } from '../routes'

export const xAmzTargetDirectoryService20150416ListIpRoutesHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.ListIpRoutes',
  postXAmzTargetDirectoryService20150416ListIpRoutesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
