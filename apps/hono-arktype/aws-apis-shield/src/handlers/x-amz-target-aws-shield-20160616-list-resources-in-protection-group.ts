import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListResourcesInProtectionGroupRequestSchema } from '../components'

export const xAmzTargetAwsShield20160616ListResourcesInProtectionGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.ListResourcesInProtectionGroup',
  sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'AWSShield_20160616.ListResourcesInProtectionGroup'",
    }),
  ),
  sValidator('json', ListResourcesInProtectionGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
