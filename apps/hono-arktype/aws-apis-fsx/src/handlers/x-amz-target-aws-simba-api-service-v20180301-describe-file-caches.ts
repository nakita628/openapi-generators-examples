import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeFileCachesRequestSchema } from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301DescribeFileCachesHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DescribeFileCaches',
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
      'x-amz-target': "'AWSSimbaAPIService_v20180301.DescribeFileCaches'",
    }),
  ),
  sValidator('json', DescribeFileCachesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
