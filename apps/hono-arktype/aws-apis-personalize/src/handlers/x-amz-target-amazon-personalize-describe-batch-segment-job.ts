import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeBatchSegmentJobRequestSchema } from '../components'

export const xAmzTargetAmazonPersonalizeDescribeBatchSegmentJobHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeBatchSegmentJob',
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
      'x-amz-target': "'AmazonPersonalize.DescribeBatchSegmentJob'",
    }),
  ),
  sValidator('json', DescribeBatchSegmentJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
