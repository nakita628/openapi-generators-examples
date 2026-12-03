import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101RemoveTagsFromResourceHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101RemoveTagsFromResourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.RemoveTagsFromResource',
  postXAmzTargetAmazonDMSv20160101RemoveTagsFromResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
