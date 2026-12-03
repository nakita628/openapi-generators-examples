import { Elysia } from 'elysia'
import {
  ArnSchema,
  AssociateContactWithAddressBookRequestSchema,
  AssociateContactWithAddressBookResponseSchema,
  LimitExceededExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessAssociatecontactwithaddressbookModel } from './model'

export const xAmzTargetAlexaforbusinessAssociatecontactwithaddressbook = new Elysia()
  .model({
    Arn: ArnSchema,
    AssociateContactWithAddressBookRequest: AssociateContactWithAddressBookRequestSchema,
    AssociateContactWithAddressBookResponse: AssociateContactWithAddressBookResponseSchema,
    LimitExceededException: LimitExceededExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AlexaForBusiness.AssociateContactWithAddressBook',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAlexaforbusinessAssociatecontactwithaddressbookModel.AssociateContactWithAddressBookHeaders,
      body: 'AssociateContactWithAddressBookRequest',
      response: { 200: 'AssociateContactWithAddressBookResponse', 480: 'LimitExceededException' },
      detail: {
        tags: [],
        description: 'Associates a contact with a given address book.',
        operationId: 'AssociateContactWithAddressBook',
      },
    },
  )
