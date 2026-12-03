import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101ListTagsForResourceHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.ListTagsForResource',
  postXAmzTargetAmazonDMSv20160101ListTagsForResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
