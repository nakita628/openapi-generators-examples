import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeDataSourceRequestSchema } from '../components'

export const xAmzTargetAwsKendraFrontendServiceDescribeDataSourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.DescribeDataSource',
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
      'x-amz-target': "'AWSKendraFrontendService.DescribeDataSource'",
    }),
  ),
  sValidator('json', DescribeDataSourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
