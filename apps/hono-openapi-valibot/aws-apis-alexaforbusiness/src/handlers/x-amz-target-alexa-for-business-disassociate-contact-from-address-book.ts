import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AlexaForBusiness.DisassociateContactFromAddressBook'),
    }),
  ),
  validator('json', DisassociateContactFromAddressBookRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
