import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeListRecipesHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeListRecipesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.ListRecipes',
  postXAmzTargetAmazonPersonalizeListRecipesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
