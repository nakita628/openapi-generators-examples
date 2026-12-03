import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UpdateAddressBookRequestSchema } from '../components'

export const xAmzTargetAlexaForBusinessUpdateAddressBookHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.UpdateAddressBook',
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
      'x-amz-target': z.literal('AlexaForBusiness.UpdateAddressBook'),
    }),
  ),
  sValidator('json', UpdateAddressBookRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
