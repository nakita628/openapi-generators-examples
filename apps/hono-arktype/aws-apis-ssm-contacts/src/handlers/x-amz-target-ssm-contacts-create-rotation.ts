import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateRotationRequestSchema } from '../components'

export const xAmzTargetSsmContactsCreateRotationHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.CreateRotation',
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
      'x-amz-target': "'SSMContacts.CreateRotation'",
    }),
  ),
  sValidator('json', CreateRotationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
