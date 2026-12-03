import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteContactRequestSchema } from '../components'

export const xAmzTargetAlexaForBusinessDeleteContactHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DeleteContact',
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
      'x-amz-target': "'AlexaForBusiness.DeleteContact'",
    }),
  ),
  sValidator('json', DeleteContactRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
