import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeAccountRequestSchema } from '../components'

export const xAmzTargetAwsOrganizationsV20161128DescribeAccountHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeAccount',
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
      'x-amz-target': "'AWSOrganizationsV20161128.DescribeAccount'",
    }),
  ),
  sValidator('json', DescribeAccountRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
