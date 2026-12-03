import { Elysia } from 'elysia'
import {
  AddressBookDescriptionSchema,
  AddressBookNameSchema,
  ArnSchema,
  ConcurrentModificationExceptionSchema,
  NameInUseExceptionSchema,
  NotFoundExceptionSchema,
  UpdateAddressBookRequestSchema,
  UpdateAddressBookResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessUpdateaddressbookModel } from './model'

export const xAmzTargetAlexaforbusinessUpdateaddressbook = new Elysia()
  .model({
    AddressBookDescription: AddressBookDescriptionSchema,
    AddressBookName: AddressBookNameSchema,
    Arn: ArnSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    NameInUseException: NameInUseExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    UpdateAddressBookRequest: UpdateAddressBookRequestSchema,
    UpdateAddressBookResponse: UpdateAddressBookResponseSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.UpdateAddressBook', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessUpdateaddressbookModel.UpdateAddressBookHeaders,
    body: 'UpdateAddressBookRequest',
    response: {
      200: 'UpdateAddressBookResponse',
      480: 'NotFoundException',
      481: 'NameInUseException',
      482: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description: 'Updates address book details by the address book ARN.',
      operationId: 'UpdateAddressBook',
    },
  })
