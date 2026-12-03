import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UpdatePhoneNumberRequestItemSchema } from '../components'

export const phoneNumbersOperationBatchUpdateHandler = new Hono().post(
  '/phone-numbers#operation=batch-update',
  sValidator('query', z.object({ operation: z.literal('batch-update') })),
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  sValidator(
    'json',
    z.object({
      UpdatePhoneNumberRequestItems: z
        .array(UpdatePhoneNumberRequestItemSchema)
        .meta({
          description:
            'The request containing the phone number IDs and product types or calling names to update.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
