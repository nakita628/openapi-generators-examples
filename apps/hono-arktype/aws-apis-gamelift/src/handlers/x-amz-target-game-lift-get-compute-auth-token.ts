import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetComputeAuthTokenInputSchema } from '../components'

export const xAmzTargetGameLiftGetComputeAuthTokenHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.GetComputeAuthToken',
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
      'x-amz-target': "'GameLift.GetComputeAuthToken'",
    }),
  ),
  sValidator('json', GetComputeAuthTokenInputSchema),
  (c) => { throw new Error('Not implemented') },
)
