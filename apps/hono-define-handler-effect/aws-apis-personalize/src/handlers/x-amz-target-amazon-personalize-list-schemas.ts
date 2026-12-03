import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeListSchemasHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeListSchemasHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.ListSchemas',
  postXAmzTargetAmazonPersonalizeListSchemasHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
