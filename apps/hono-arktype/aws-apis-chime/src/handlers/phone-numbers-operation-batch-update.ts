import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdatePhoneNumberRequestItemSchema } from '../components'

export const phoneNumbersOperationBatchUpdateHandler = new Hono().post(
  '/phone-numbers#operation=batch-update',
  sValidator('query', type({ operation: "'batch-update'" })),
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
      UpdatePhoneNumberRequestItems: type(UpdatePhoneNumberRequestItemSchema)
        .array()
        .describe(
          'The request containing the phone number IDs and product types or calling names to update.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
