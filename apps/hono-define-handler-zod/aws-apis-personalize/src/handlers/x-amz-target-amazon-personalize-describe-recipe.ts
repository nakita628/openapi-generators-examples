import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeDescribeRecipeHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeDescribeRecipeHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeRecipe',
  postXAmzTargetAmazonPersonalizeDescribeRecipeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
