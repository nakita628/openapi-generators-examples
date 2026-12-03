import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeClusterRequestSchema } from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceDescribeClusterHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeCluster',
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
      'x-amz-target': "'AWSIESnowballJobManagementService.DescribeCluster'",
    }),
  ),
  sValidator('json', DescribeClusterRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
