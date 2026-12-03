import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetJobRequestSchema } from '../components'

export const xAmzTargetAwsGlueGetJobHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetJob',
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
      'x-amz-target': "'AWSGlue.GetJob'",
    }),
  ),
  sValidator('json', GetJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
