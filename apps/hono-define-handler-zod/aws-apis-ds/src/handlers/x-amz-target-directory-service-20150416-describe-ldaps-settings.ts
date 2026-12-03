import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416DescribeLDAPSSettingsHandler } from '../routes'

export const xAmzTargetDirectoryService20150416DescribeLdapsSettingsHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.DescribeLDAPSSettings',
  postXAmzTargetDirectoryService20150416DescribeLDAPSSettingsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
