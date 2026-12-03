import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101ImportCertificateHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101ImportCertificateHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.ImportCertificate',
  postXAmzTargetAmazonDMSv20160101ImportCertificateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
