import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StartJobRunRequestSchema } from '../components'

export const xAmzTargetAwsGlueStartJobRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.StartJobRun',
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
      'x-amz-target': "'AWSGlue.StartJobRun'",
    }),
  ),
  sValidator('json', StartJobRunRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
