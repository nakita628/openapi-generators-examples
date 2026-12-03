import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateScriptInputSchema } from '../components'

export const xAmzTargetGameLiftUpdateScriptHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.UpdateScript',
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
      'x-amz-target': "'GameLift.UpdateScript'",
    }),
  ),
  sValidator('json', UpdateScriptInputSchema),
  (c) => { throw new Error('Not implemented') },
)
