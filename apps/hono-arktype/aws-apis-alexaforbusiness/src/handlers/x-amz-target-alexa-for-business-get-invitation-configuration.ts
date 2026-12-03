import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetInvitationConfigurationRequestSchema } from '../components'

export const xAmzTargetAlexaForBusinessGetInvitationConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetInvitationConfiguration',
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
      'x-amz-target': "'AlexaForBusiness.GetInvitationConfiguration'",
    }),
  ),
  sValidator('json', GetInvitationConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
