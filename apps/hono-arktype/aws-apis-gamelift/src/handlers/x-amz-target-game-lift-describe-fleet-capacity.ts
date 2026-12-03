import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeFleetCapacityInputSchema } from '../components'

export const xAmzTargetGameLiftDescribeFleetCapacityHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeFleetCapacity',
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
      'x-amz-target': "'GameLift.DescribeFleetCapacity'",
    }),
  ),
  sValidator('json', DescribeFleetCapacityInputSchema),
  (c) => { throw new Error('Not implemented') },
)
