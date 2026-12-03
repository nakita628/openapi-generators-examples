import { Elysia } from 'elysia'
import {
  AddressBookSchema,
  AddressBookDescriptionSchema,
  AddressBookNameSchema,
  ArnSchema,
  GetAddressBookRequestSchema,
  GetAddressBookResponseSchema,
  NotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessGetaddressbookModel } from './model'

export const xAmzTargetAlexaforbusinessGetaddressbook = new Elysia()
  .model({
    AddressBook: AddressBookSchema,
    AddressBookDescription: AddressBookDescriptionSchema,
    AddressBookName: AddressBookNameSchema,
    Arn: ArnSchema,
    GetAddressBookRequest: GetAddressBookRequestSchema,
    GetAddressBookResponse: GetAddressBookResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.GetAddressBook', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessGetaddressbookModel.GetAddressBookHeaders,
    body: 'GetAddressBookRequest',
    response: { 200: 'GetAddressBookResponse', 480: 'NotFoundException' },
    detail: {
      tags: [],
      description: 'Gets address the book details by the address book ARN.',
      operationId: 'GetAddressBook',
    },
  })
