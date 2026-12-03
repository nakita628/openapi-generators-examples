import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateContactRequestSchema } from '../components'

export const xAmzTargetSsmContactsCreateContactHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.CreateContact',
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
      'x-amz-target': "'SSMContacts.CreateContact'",
    }),
  ),
  sValidator('json', CreateContactRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
