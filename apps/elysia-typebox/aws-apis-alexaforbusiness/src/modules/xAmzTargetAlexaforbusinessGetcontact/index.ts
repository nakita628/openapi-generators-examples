import { Elysia } from 'elysia'
import {
  ArnSchema,
  ContactSchema,
  ContactNameSchema,
  GetContactRequestSchema,
  GetContactResponseSchema,
  NotFoundExceptionSchema,
  PhoneNumberSchema,
  PhoneNumberListSchema,
  PhoneNumberTypeSchema,
  RawPhoneNumberSchema,
  SipAddressSchema,
  SipAddressListSchema,
  SipTypeSchema,
  SipUriSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessGetcontactModel } from './model'

export const xAmzTargetAlexaforbusinessGetcontact = new Elysia()
  .model({
    Arn: ArnSchema,
    Contact: ContactSchema,
    ContactName: ContactNameSchema,
    GetContactRequest: GetContactRequestSchema,
    GetContactResponse: GetContactResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
    PhoneNumber: PhoneNumberSchema,
    PhoneNumberList: PhoneNumberListSchema,
    PhoneNumberType: PhoneNumberTypeSchema,
    RawPhoneNumber: RawPhoneNumberSchema,
    SipAddress: SipAddressSchema,
    SipAddressList: SipAddressListSchema,
    SipType: SipTypeSchema,
    SipUri: SipUriSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.GetContact', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessGetcontactModel.GetContactHeaders,
    body: 'GetContactRequest',
    response: { 200: 'GetContactResponse', 480: 'NotFoundException' },
    detail: {
      tags: [],
      description: 'Gets the contact details by the contact ARN.',
      operationId: 'GetContact',
    },
  })
