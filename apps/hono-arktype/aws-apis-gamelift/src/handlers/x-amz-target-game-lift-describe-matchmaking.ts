import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeMatchmakingInputSchema } from '../components'

export const xAmzTargetGameLiftDescribeMatchmakingHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeMatchmaking',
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
      'x-amz-target': "'GameLift.DescribeMatchmaking'",
    }),
  ),
  sValidator('json', DescribeMatchmakingInputSchema),
  (c) => { throw new Error('Not implemented') },
)
