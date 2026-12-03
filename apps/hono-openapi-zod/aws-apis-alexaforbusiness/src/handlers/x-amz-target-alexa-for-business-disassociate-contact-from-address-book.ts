import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DisassociateContactFromAddressBookResponseSchema,
  DisassociateContactFromAddressBookRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessDisassociateContactFromAddressBookHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DisassociateContactFromAddressBook',
  describeRoute({
    operationId: 'DisassociateContactFromAddressBook',
    description: 'Disassociates a contact from a given address book.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(DisassociateContactFromAddressBookResponseSchema),
          },
        },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AlexaForBusiness.DisassociateContactFromAddressBook'),
    }),
  ),
  validator('json', DisassociateContactFromAddressBookRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
