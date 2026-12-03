import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416ListCertificatesHandler } from '../routes'

export const xAmzTargetDirectoryService20150416ListCertificatesHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.ListCertificates',
  postXAmzTargetDirectoryService20150416ListCertificatesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
