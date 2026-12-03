import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeDeleteSchemaHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeDeleteSchemaHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DeleteSchema',
  postXAmzTargetAmazonPersonalizeDeleteSchemaHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
