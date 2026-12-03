import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StringSchema } from '../components'

export const phoneNumbersOperationBatchDeleteHandler = new Hono().post(
  '/phone-numbers#operation=batch-delete',
  sValidator('query', type({ operation: "'batch-delete'" })),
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
    }),
  ),
  sValidator(
    'json',
    type({
      PhoneNumberIds: type(type(StringSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('List of phone number IDs.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
