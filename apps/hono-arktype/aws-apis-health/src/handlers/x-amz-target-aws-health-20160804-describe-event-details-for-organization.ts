import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeEventDetailsForOrganizationRequestSchema } from '../components'

export const xAmzTargetAwsHealth20160804DescribeEventDetailsForOrganizationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSHealth_20160804.DescribeEventDetailsForOrganization',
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
        'x-amz-target': "'AWSHealth_20160804.DescribeEventDetailsForOrganization'",
      }),
    ),
    sValidator('json', DescribeEventDetailsForOrganizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
