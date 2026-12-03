import { Elysia } from 'elysia'
import {
  AddressBookDescriptionSchema,
  AddressBookNameSchema,
  AlreadyExistsExceptionSchema,
  ArnSchema,
  ClientRequestTokenSchema,
  CreateAddressBookRequestSchema,
  CreateAddressBookResponseSchema,
  LimitExceededExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessCreateaddressbookModel } from './model'

export const xAmzTargetAlexaforbusinessCreateaddressbook = new Elysia()
  .model({
    AddressBookDescription: AddressBookDescriptionSchema,
    AddressBookName: AddressBookNameSchema,
    AlreadyExistsException: AlreadyExistsExceptionSchema,
    Arn: ArnSchema,
    ClientRequestToken: ClientRequestTokenSchema,
    CreateAddressBookRequest: CreateAddressBookRequestSchema,
    CreateAddressBookResponse: CreateAddressBookResponseSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.CreateAddressBook', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessCreateaddressbookModel.CreateAddressBookHeaders,
    body: 'CreateAddressBookRequest',
    response: {
      200: 'CreateAddressBookResponse',
      480: 'AlreadyExistsException',
      481: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description: 'Creates an address book with the specified details.',
      operationId: 'CreateAddressBook',
    },
  })
