import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416DescribeCertificateHandler } from '../routes'

export const xAmzTargetDirectoryService20150416DescribeCertificateHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.DescribeCertificate',
  postXAmzTargetDirectoryService20150416DescribeCertificateHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
