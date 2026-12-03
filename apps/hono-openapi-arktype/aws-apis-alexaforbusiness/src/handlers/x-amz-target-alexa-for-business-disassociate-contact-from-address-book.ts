import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.DisassociateContactFromAddressBook'",
    }),
  ),
  validator('json', DisassociateContactFromAddressBookRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
