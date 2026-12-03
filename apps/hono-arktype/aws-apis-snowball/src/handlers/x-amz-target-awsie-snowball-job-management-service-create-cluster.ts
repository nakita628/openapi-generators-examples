import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateClusterRequestSchema } from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceCreateClusterHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateCluster',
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
      'x-amz-target': "'AWSIESnowballJobManagementService.CreateCluster'",
    }),
  ),
  sValidator('json', CreateClusterRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
