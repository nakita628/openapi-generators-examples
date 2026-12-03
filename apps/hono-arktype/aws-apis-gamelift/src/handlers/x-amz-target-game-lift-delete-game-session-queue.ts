import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteGameSessionQueueInputSchema } from '../components'

export const xAmzTargetGameLiftDeleteGameSessionQueueHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DeleteGameSessionQueue',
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
      'x-amz-target': "'GameLift.DeleteGameSessionQueue'",
    }),
  ),
  sValidator('json', DeleteGameSessionQueueInputSchema),
  (c) => { throw new Error('Not implemented') },
)
