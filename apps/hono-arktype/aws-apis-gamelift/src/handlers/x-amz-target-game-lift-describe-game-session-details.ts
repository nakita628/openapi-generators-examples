import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeGameSessionDetailsInputSchema } from '../components'

export const xAmzTargetGameLiftDescribeGameSessionDetailsHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeGameSessionDetails',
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
      'x-amz-target': "'GameLift.DescribeGameSessionDetails'",
    }),
  ),
  sValidator('json', DescribeGameSessionDetailsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
