import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StartMatchBackfillInputSchema } from '../components'

export const xAmzTargetGameLiftStartMatchBackfillHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.StartMatchBackfill',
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
      'x-amz-target': "'GameLift.StartMatchBackfill'",
    }),
  ),
  sValidator('json', StartMatchBackfillInputSchema),
  (c) => { throw new Error('Not implemented') },
)
