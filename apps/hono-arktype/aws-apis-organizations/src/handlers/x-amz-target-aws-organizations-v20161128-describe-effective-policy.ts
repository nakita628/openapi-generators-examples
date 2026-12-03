import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeEffectivePolicyRequestSchema } from '../components'

export const xAmzTargetAwsOrganizationsV20161128DescribeEffectivePolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeEffectivePolicy',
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
      'x-amz-target': "'AWSOrganizationsV20161128.DescribeEffectivePolicy'",
    }),
  ),
  sValidator('json', DescribeEffectivePolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
