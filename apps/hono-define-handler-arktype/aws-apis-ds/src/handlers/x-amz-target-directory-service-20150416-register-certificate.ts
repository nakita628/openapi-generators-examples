import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416RegisterCertificateHandler } from '../routes'

export const xAmzTargetDirectoryService20150416RegisterCertificateHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.RegisterCertificate',
  postXAmzTargetDirectoryService20150416RegisterCertificateHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
