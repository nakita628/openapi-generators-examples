import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeFleetLocationUtilizationInputSchema } from '../components'

export const xAmzTargetGameLiftDescribeFleetLocationUtilizationHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeFleetLocationUtilization',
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
      'x-amz-target': "'GameLift.DescribeFleetLocationUtilization'",
    }),
  ),
  sValidator('json', DescribeFleetLocationUtilizationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
