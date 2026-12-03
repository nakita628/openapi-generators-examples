import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StringSchema } from '../components'

export const phoneNumbersOperationBatchDeleteHandler = new Hono().post(
  '/phone-numbers#operation=batch-delete',
  sValidator('query', z.object({ operation: z.literal('batch-delete') })),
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
      PhoneNumberIds: z
        .array(StringSchema)
        .min(1)
        .meta({ description: 'List of phone number IDs.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
