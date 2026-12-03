import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DeleteCertificateHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DeleteCertificateHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DeleteCertificate',
  postXAmzTargetAmazonDMSv20160101DeleteCertificateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
