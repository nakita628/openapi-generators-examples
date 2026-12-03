import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateBatchSegmentJobRequestSchema } from '../components'

export const xAmzTargetAmazonPersonalizeCreateBatchSegmentJobHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.CreateBatchSegmentJob',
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
      'x-amz-target': "'AmazonPersonalize.CreateBatchSegmentJob'",
    }),
  ),
  sValidator('json', CreateBatchSegmentJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
