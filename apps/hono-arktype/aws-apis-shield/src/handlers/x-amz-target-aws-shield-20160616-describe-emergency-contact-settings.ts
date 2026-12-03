import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeEmergencyContactSettingsRequestSchema } from '../components'

export const xAmzTargetAwsShield20160616DescribeEmergencyContactSettingsHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.DescribeEmergencyContactSettings',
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
      'x-amz-target': "'AWSShield_20160616.DescribeEmergencyContactSettings'",
    }),
  ),
  sValidator('json', DescribeEmergencyContactSettingsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
