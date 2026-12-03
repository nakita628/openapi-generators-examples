import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101AddTagsToResourceHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101AddTagsToResourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.AddTagsToResource',
  postXAmzTargetAmazonDMSv20160101AddTagsToResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
