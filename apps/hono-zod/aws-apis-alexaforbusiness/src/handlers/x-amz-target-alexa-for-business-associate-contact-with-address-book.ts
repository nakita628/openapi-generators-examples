import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AssociateContactWithAddressBookRequestSchema } from '../components'

export const xAmzTargetAlexaForBusinessAssociateContactWithAddressBookHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.AssociateContactWithAddressBook',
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
      'x-amz-target': z.literal('AlexaForBusiness.AssociateContactWithAddressBook'),
    }),
  ),
  sValidator('json', AssociateContactWithAddressBookRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
