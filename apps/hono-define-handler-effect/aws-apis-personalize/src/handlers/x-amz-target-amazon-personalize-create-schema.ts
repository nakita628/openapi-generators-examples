import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeCreateSchemaHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeCreateSchemaHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.CreateSchema',
  postXAmzTargetAmazonPersonalizeCreateSchemaHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
