import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateGameSessionQueueInputSchema } from '../components'

export const xAmzTargetGameLiftCreateGameSessionQueueHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.CreateGameSessionQueue',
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
      'x-amz-target': "'GameLift.CreateGameSessionQueue'",
    }),
  ),
  sValidator('json', CreateGameSessionQueueInputSchema),
  (c) => { throw new Error('Not implemented') },
)
