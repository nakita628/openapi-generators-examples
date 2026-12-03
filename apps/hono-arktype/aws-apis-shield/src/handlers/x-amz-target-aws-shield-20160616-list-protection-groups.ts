import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListProtectionGroupsRequestSchema } from '../components'

export const xAmzTargetAwsShield20160616ListProtectionGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.ListProtectionGroups',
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
      'x-amz-target': "'AWSShield_20160616.ListProtectionGroups'",
    }),
  ),
  sValidator('json', ListProtectionGroupsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
