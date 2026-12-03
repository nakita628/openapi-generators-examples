import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetMLTaskRunRequestSchema } from '../components'

export const xAmzTargetAwsGlueGetMlTaskRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetMLTaskRun',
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
      'x-amz-target': "'AWSGlue.GetMLTaskRun'",
    }),
  ),
  sValidator('json', GetMLTaskRunRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
