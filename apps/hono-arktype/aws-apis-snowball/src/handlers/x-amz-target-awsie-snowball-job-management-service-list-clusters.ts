import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListClustersRequestSchema } from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceListClustersHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.ListClusters',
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
      'x-amz-target': "'AWSIESnowballJobManagementService.ListClusters'",
    }),
  ),
  sValidator('json', ListClustersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
