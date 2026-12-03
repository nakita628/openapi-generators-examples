import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListTagsRequestSchema } from '../components'

export const xAmzTargetAmazonDaxv3ListTagsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.ListTags',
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
      'x-amz-target': "'AmazonDAXV3.ListTags'",
    }),
  ),
  sValidator('json', ListTagsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
