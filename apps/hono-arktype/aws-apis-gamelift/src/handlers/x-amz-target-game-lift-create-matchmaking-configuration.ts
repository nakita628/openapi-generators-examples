import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateMatchmakingConfigurationInputSchema } from '../components'

export const xAmzTargetGameLiftCreateMatchmakingConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.CreateMatchmakingConfiguration',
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
      'x-amz-target': "'GameLift.CreateMatchmakingConfiguration'",
    }),
  ),
  sValidator('json', CreateMatchmakingConfigurationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
