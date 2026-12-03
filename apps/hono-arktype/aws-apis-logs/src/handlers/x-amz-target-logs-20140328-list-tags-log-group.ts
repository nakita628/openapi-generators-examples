import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListTagsLogGroupRequestSchema } from '../components'

export const xAmzTargetLogs20140328ListTagsLogGroupHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.ListTagsLogGroup',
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
      'x-amz-target': "'Logs_20140328.ListTagsLogGroup'",
    }),
  ),
  sValidator('json', ListTagsLogGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
