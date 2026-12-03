import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RunStatementRequestSchema } from '../components'

export const xAmzTargetAwsGlueRunStatementHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.RunStatement',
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
      'x-amz-target': "'AWSGlue.RunStatement'",
    }),
  ),
  sValidator('json', RunStatementRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
