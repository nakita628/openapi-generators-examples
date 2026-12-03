import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteFilterRequestSchema } from '../components'

export const xAmzTargetAmazonPersonalizeDeleteFilterHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DeleteFilter',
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
      'x-amz-target': "'AmazonPersonalize.DeleteFilter'",
    }),
  ),
  sValidator('json', DeleteFilterRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
