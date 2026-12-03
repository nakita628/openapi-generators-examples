import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeGameServerInstancesInputSchema } from '../components'

export const xAmzTargetGameLiftDescribeGameServerInstancesHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeGameServerInstances',
  sValidator('query', type({ 'Limit?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'GameLift.DescribeGameServerInstances'",
    }),
  ),
  sValidator('json', DescribeGameServerInstancesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
