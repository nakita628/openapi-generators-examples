import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteSkillAuthorizationRequestSchema } from '../components'

export const xAmzTargetAlexaForBusinessDeleteSkillAuthorizationHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DeleteSkillAuthorization',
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
      'x-amz-target': "'AlexaForBusiness.DeleteSkillAuthorization'",
    }),
  ),
  sValidator('json', DeleteSkillAuthorizationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
