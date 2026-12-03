import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreatePlayerSessionInputSchema } from '../components'

export const xAmzTargetGameLiftCreatePlayerSessionHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.CreatePlayerSession',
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
      'x-amz-target': "'GameLift.CreatePlayerSession'",
    }),
  ),
  sValidator('json', CreatePlayerSessionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
