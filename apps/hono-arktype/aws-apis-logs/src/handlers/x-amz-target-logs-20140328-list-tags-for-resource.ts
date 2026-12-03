import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListTagsForResourceRequestSchema } from '../components'

export const xAmzTargetLogs20140328ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.ListTagsForResource',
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
      'x-amz-target': "'Logs_20140328.ListTagsForResource'",
    }),
  ),
  sValidator('json', ListTagsForResourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
