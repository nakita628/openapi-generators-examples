import { Elysia } from 'elysia'
import {
  ArnSchema,
  ConcurrentModificationExceptionSchema,
  DeleteAddressBookRequestSchema,
  DeleteAddressBookResponseSchema,
  NotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessDeleteaddressbookModel } from './model'

export const xAmzTargetAlexaforbusinessDeleteaddressbook = new Elysia()
  .model({
    Arn: ArnSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteAddressBookRequest: DeleteAddressBookRequestSchema,
    DeleteAddressBookResponse: DeleteAddressBookResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.DeleteAddressBook', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessDeleteaddressbookModel.DeleteAddressBookHeaders,
    body: 'DeleteAddressBookRequest',
    response: {
      200: 'DeleteAddressBookResponse',
      480: 'NotFoundException',
      481: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description: 'Deletes an address book by the address book ARN.',
      operationId: 'DeleteAddressBook',
    },
  })
