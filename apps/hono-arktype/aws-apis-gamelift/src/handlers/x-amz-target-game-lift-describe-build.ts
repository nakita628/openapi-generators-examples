import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeBuildInputSchema } from '../components'

export const xAmzTargetGameLiftDescribeBuildHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DescribeBuild',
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
      'x-amz-target': "'GameLift.DescribeBuild'",
    }),
  ),
  sValidator('json', DescribeBuildInputSchema),
  (c) => { throw new Error('Not implemented') },
)
