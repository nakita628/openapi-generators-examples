import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeSolutionRequestSchema } from '../components'

export const xAmzTargetAmazonPersonalizeDescribeSolutionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeSolution',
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
      'x-amz-target': "'AmazonPersonalize.DescribeSolution'",
    }),
  ),
  sValidator('json', DescribeSolutionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
