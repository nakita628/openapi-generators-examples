import { Elysia } from 'elysia'
import {
  AlreadyExistsExceptionSchema,
  ArnSchema,
  ClientRequestTokenSchema,
  ContactNameSchema,
  CreateContactRequestSchema,
  CreateContactResponseSchema,
  LimitExceededExceptionSchema,
  PhoneNumberSchema,
  PhoneNumberListSchema,
  PhoneNumberTypeSchema,
  RawPhoneNumberSchema,
  SipAddressSchema,
  SipAddressListSchema,
  SipTypeSchema,
  SipUriSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessCreatecontactModel } from './model'

export const xAmzTargetAlexaforbusinessCreatecontact = new Elysia()
  .model({
    AlreadyExistsException: AlreadyExistsExceptionSchema,
    Arn: ArnSchema,
    ClientRequestToken: ClientRequestTokenSchema,
    ContactName: ContactNameSchema,
    CreateContactRequest: CreateContactRequestSchema,
    CreateContactResponse: CreateContactResponseSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    PhoneNumber: PhoneNumberSchema,
    PhoneNumberList: PhoneNumberListSchema,
    PhoneNumberType: PhoneNumberTypeSchema,
    RawPhoneNumber: RawPhoneNumberSchema,
    SipAddress: SipAddressSchema,
    SipAddressList: SipAddressListSchema,
    SipType: SipTypeSchema,
    SipUri: SipUriSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.CreateContact', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessCreatecontactModel.CreateContactHeaders,
    body: 'CreateContactRequest',
    response: {
      200: 'CreateContactResponse',
      480: 'AlreadyExistsException',
      481: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description: 'Creates a contact with the specified details.',
      operationId: 'CreateContact',
    },
  })
