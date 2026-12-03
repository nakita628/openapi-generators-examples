import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DescribeCertificatesHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DescribeCertificatesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeCertificates',
  postXAmzTargetAmazonDMSv20160101DescribeCertificatesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
