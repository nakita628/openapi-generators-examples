import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CancelClusterRequestSchema } from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceCancelClusterHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.CancelCluster',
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
      'x-amz-target': "'AWSIESnowballJobManagementService.CancelCluster'",
    }),
  ),
  sValidator('json', CancelClusterRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
