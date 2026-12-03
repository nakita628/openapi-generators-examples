import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateFleetInputSchema } from '../components'

export const xAmzTargetGameLiftCreateFleetHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.CreateFleet',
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
      'x-amz-target': "'GameLift.CreateFleet'",
    }),
  ),
  sValidator('json', CreateFleetInputSchema),
  (c) => { throw new Error('Not implemented') },
)
