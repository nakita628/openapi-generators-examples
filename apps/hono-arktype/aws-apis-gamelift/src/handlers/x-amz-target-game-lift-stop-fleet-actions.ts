import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StopFleetActionsInputSchema } from '../components'

export const xAmzTargetGameLiftStopFleetActionsHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.StopFleetActions',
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
      'x-amz-target': "'GameLift.StopFleetActions'",
    }),
  ),
  sValidator('json', StopFleetActionsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
