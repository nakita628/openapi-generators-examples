import { Hono } from 'hono'
import { postXAmzTargetDirectoryService20150416DeregisterCertificateHandler } from '../routes'

export const xAmzTargetDirectoryService20150416DeregisterCertificateHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.DeregisterCertificate',
  postXAmzTargetDirectoryService20150416DeregisterCertificateHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
