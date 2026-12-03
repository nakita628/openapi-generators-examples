import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteRepositoryPolicyRequestSchema } from '../components'

export const xAmzTargetSpencerFrontendServiceDeleteRepositoryPolicyHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.DeleteRepositoryPolicy',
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
      'x-amz-target': "'SpencerFrontendService.DeleteRepositoryPolicy'",
    }),
  ),
  sValidator('json', DeleteRepositoryPolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
