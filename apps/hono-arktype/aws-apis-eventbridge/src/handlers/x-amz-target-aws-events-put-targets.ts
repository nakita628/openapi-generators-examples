import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PutTargetsRequestSchema } from '../components'

export const xAmzTargetAwsEventsPutTargetsHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.PutTargets',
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
      'x-amz-target': "'AWSEvents.PutTargets'",
    }),
  ),
  sValidator('json', PutTargetsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
