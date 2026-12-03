import { Elysia } from 'elysia'
import {
  ArnSchema,
  DisassociateContactFromAddressBookRequestSchema,
  DisassociateContactFromAddressBookResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessDisassociatecontactfromaddressbookModel } from './model'

export const xAmzTargetAlexaforbusinessDisassociatecontactfromaddressbook = new Elysia()
  .model({
    Arn: ArnSchema,
    DisassociateContactFromAddressBookRequest: DisassociateContactFromAddressBookRequestSchema,
    DisassociateContactFromAddressBookResponse: DisassociateContactFromAddressBookResponseSchema,
  })
  .post(
    '/#X-Amz-Target=AlexaForBusiness.DisassociateContactFromAddressBook',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAlexaforbusinessDisassociatecontactfromaddressbookModel.DisassociateContactFromAddressBookHeaders,
      body: 'DisassociateContactFromAddressBookRequest',
      response: { 200: 'DisassociateContactFromAddressBookResponse' },
      detail: {
        tags: [],
        description: 'Disassociates a contact from a given address book.',
        operationId: 'DisassociateContactFromAddressBook',
      },
    },
  )
