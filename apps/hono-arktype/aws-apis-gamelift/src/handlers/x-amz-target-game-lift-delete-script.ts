import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteScriptInputSchema } from '../components'

export const xAmzTargetGameLiftDeleteScriptHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DeleteScript',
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
      'x-amz-target': "'GameLift.DeleteScript'",
    }),
  ),
  sValidator('json', DeleteScriptInputSchema),
  (c) => { throw new Error('Not implemented') },
)
