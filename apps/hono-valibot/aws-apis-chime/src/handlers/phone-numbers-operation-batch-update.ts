import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UpdatePhoneNumberRequestItemSchema } from '../components'

export const phoneNumbersOperationBatchUpdateHandler = new Hono().post(
  '/phone-numbers#operation=batch-update',
  sValidator('query', v.object({ operation: v.literal('batch-update') })),
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.object({
      UpdatePhoneNumberRequestItems: v.pipe(
        v.array(UpdatePhoneNumberRequestItemSchema),
        v.description(
          'The request containing the phone number IDs and product types or calling names to update.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
