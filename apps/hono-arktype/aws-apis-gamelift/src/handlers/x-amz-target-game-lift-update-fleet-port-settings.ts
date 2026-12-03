import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateFleetPortSettingsInputSchema } from '../components'

export const xAmzTargetGameLiftUpdateFleetPortSettingsHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.UpdateFleetPortSettings',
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
      'x-amz-target': "'GameLift.UpdateFleetPortSettings'",
    }),
  ),
  sValidator('json', UpdateFleetPortSettingsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
