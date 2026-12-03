import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeAccessControlConfigurationRequestSchema } from '../components'

export const xAmzTargetAwsKendraFrontendServiceDescribeAccessControlConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSKendraFrontendService.DescribeAccessControlConfiguration',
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
        'x-amz-target': "'AWSKendraFrontendService.DescribeAccessControlConfiguration'",
      }),
    ),
    sValidator('json', DescribeAccessControlConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
