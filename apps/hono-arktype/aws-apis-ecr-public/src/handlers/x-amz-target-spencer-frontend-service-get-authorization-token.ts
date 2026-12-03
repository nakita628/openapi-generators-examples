import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetAuthorizationTokenRequestSchema } from '../components'

export const xAmzTargetSpencerFrontendServiceGetAuthorizationTokenHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.GetAuthorizationToken',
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
      'x-amz-target': "'SpencerFrontendService.GetAuthorizationToken'",
    }),
  ),
  sValidator('json', GetAuthorizationTokenRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
