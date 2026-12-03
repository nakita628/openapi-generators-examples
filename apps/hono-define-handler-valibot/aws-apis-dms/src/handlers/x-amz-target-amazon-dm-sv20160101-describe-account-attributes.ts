import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DescribeAccountAttributesHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DescribeAccountAttributesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeAccountAttributes',
  postXAmzTargetAmazonDMSv20160101DescribeAccountAttributesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
