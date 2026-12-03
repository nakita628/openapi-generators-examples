import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateNetworkProfileRequestSchema } from '../components'

export const xAmzTargetAlexaForBusinessCreateNetworkProfileHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.CreateNetworkProfile',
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
      'x-amz-target': "'AlexaForBusiness.CreateNetworkProfile'",
    }),
  ),
  sValidator('json', CreateNetworkProfileRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
