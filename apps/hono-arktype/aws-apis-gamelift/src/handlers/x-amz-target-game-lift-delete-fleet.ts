import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteFleetInputSchema } from '../components'

export const xAmzTargetGameLiftDeleteFleetHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DeleteFleet',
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
      'x-amz-target': "'GameLift.DeleteFleet'",
    }),
  ),
  sValidator('json', DeleteFleetInputSchema),
  (c) => { throw new Error('Not implemented') },
)
