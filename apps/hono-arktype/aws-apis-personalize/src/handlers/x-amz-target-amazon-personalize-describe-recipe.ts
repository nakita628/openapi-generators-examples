import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeRecipeRequestSchema } from '../components'

export const xAmzTargetAmazonPersonalizeDescribeRecipeHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeRecipe',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonPersonalize.DescribeRecipe'",
    }),
  ),
  sValidator('json', DescribeRecipeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
