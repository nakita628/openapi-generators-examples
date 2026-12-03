import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetRotationRequestSchema } from '../components'

export const xAmzTargetSsmContactsGetRotationHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.GetRotation',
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
      'x-amz-target': "'SSMContacts.GetRotation'",
    }),
  ),
  sValidator('json', GetRotationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
