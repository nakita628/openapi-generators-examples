import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BatchStopJobRunRequestSchema } from '../components'

export const xAmzTargetAwsGlueBatchStopJobRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.BatchStopJobRun',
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
      'x-amz-target': "'AWSGlue.BatchStopJobRun'",
    }),
  ),
  sValidator('json', BatchStopJobRunRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
