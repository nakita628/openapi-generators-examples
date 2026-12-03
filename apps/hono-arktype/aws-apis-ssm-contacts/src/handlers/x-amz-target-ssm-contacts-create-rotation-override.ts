import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateRotationOverrideRequestSchema } from '../components'

export const xAmzTargetSsmContactsCreateRotationOverrideHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.CreateRotationOverride',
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
      'x-amz-target': "'SSMContacts.CreateRotationOverride'",
    }),
  ),
  sValidator('json', CreateRotationOverrideRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
