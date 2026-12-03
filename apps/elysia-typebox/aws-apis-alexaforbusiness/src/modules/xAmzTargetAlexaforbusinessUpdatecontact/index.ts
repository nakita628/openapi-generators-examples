import { Elysia } from 'elysia'
import {
  ArnSchema,
  ConcurrentModificationExceptionSchema,
  ContactNameSchema,
  NotFoundExceptionSchema,
  PhoneNumberSchema,
  PhoneNumberListSchema,
  PhoneNumberTypeSchema,
  RawPhoneNumberSchema,
  SipAddressSchema,
  SipAddressListSchema,
  SipTypeSchema,
  SipUriSchema,
  UpdateContactRequestSchema,
  UpdateContactResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessUpdatecontactModel } from './model'

export const xAmzTargetAlexaforbusinessUpdatecontact = new Elysia()
  .model({
    Arn: ArnSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    ContactName: ContactNameSchema,
    NotFoundException: NotFoundExceptionSchema,
    PhoneNumber: PhoneNumberSchema,
    PhoneNumberList: PhoneNumberListSchema,
    PhoneNumberType: PhoneNumberTypeSchema,
    RawPhoneNumber: RawPhoneNumberSchema,
    SipAddress: SipAddressSchema,
    SipAddressList: SipAddressListSchema,
    SipType: SipTypeSchema,
    SipUri: SipUriSchema,
    UpdateContactRequest: UpdateContactRequestSchema,
    UpdateContactResponse: UpdateContactResponseSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.UpdateContact', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessUpdatecontactModel.UpdateContactHeaders,
    body: 'UpdateContactRequest',
    response: {
      200: 'UpdateContactResponse',
      480: 'NotFoundException',
      481: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description: 'Updates the contact details by the contact ARN.',
      operationId: 'UpdateContact',
    },
  })
