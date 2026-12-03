import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateLocationInputSchema } from '../components'

export const xAmzTargetGameLiftCreateLocationHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.CreateLocation',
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
      'x-amz-target': "'GameLift.CreateLocation'",
    }),
  ),
  sValidator('json', CreateLocationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
