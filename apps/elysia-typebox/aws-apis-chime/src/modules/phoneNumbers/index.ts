import { Elysia, t } from 'elysia'
import {
  Alpha2CountryCodeSchema,
  BadRequestExceptionSchema,
  CallingNameSchema,
  CallingNameStatusSchema,
  ConflictExceptionSchema,
  E164PhoneNumberSchema,
  ForbiddenExceptionSchema,
  GetPhoneNumberResponseSchema,
  Iso8601TimestampSchema,
  ListPhoneNumbersResponseSchema,
  NotFoundExceptionSchema,
  NullableBooleanSchema,
  PhoneNumberSchema,
  PhoneNumberAssociationSchema,
  PhoneNumberAssociationListSchema,
  PhoneNumberAssociationNameSchema,
  PhoneNumberCapabilitiesSchema,
  PhoneNumberListSchema,
  PhoneNumberProductTypeSchema,
  PhoneNumberStatusSchema,
  PhoneNumberTypeSchema,
  ServiceFailureExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StringSchema,
  ThrottledClientExceptionSchema,
  UnauthorizedClientExceptionSchema,
  UpdatePhoneNumberResponseSchema,
} from '../../components/schemas'
import { PhoneNumbersModel } from './model'

export const phoneNumbers = new Elysia()
  .model({
    Alpha2CountryCode: Alpha2CountryCodeSchema,
    BadRequestException: BadRequestExceptionSchema,
    CallingName: CallingNameSchema,
    CallingNameStatus: CallingNameStatusSchema,
    ConflictException: ConflictExceptionSchema,
    E164PhoneNumber: E164PhoneNumberSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    GetPhoneNumberResponse: GetPhoneNumberResponseSchema,
    Iso8601Timestamp: Iso8601TimestampSchema,
    ListPhoneNumbersResponse: ListPhoneNumbersResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
    NullableBoolean: NullableBooleanSchema,
    PhoneNumber: PhoneNumberSchema,
    PhoneNumberAssociation: PhoneNumberAssociationSchema,
    PhoneNumberAssociationList: PhoneNumberAssociationListSchema,
    PhoneNumberAssociationName: PhoneNumberAssociationNameSchema,
    PhoneNumberCapabilities: PhoneNumberCapabilitiesSchema,
    PhoneNumberList: PhoneNumberListSchema,
    PhoneNumberProductType: PhoneNumberProductTypeSchema,
    PhoneNumberStatus: PhoneNumberStatusSchema,
    PhoneNumberType: PhoneNumberTypeSchema,
    ServiceFailureException: ServiceFailureExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    String: StringSchema,
    ThrottledClientException: ThrottledClientExceptionSchema,
    UnauthorizedClientException: UnauthorizedClientExceptionSchema,
    UpdatePhoneNumberResponse: UpdatePhoneNumberResponseSchema,
  })
  .get('/phone-numbers/:phoneNumberId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PhoneNumbersModel.GetPhoneNumberParams,
    headers: PhoneNumbersModel.GetPhoneNumberHeaders,
    response: {
      200: 'GetPhoneNumberResponse',
      480: 'UnauthorizedClientException',
      481: 'NotFoundException',
      482: 'ForbiddenException',
      483: 'BadRequestException',
      484: 'ThrottledClientException',
      485: 'ServiceUnavailableException',
      486: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves details for the specified phone number ID, such as associations, capabilities, and product type.',
      operationId: 'GetPhoneNumber',
    },
  })
  .post('/phone-numbers/:phoneNumberId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: PhoneNumbersModel.UpdatePhoneNumberParams,
    headers: PhoneNumbersModel.UpdatePhoneNumberHeaders,
    body: PhoneNumbersModel.UpdatePhoneNumberBody,
    response: {
      200: 'UpdatePhoneNumberResponse',
      480: 'UnauthorizedClientException',
      481: 'NotFoundException',
      482: 'ForbiddenException',
      483: 'BadRequestException',
      484: 'ThrottledClientException',
      485: 'ConflictException',
      486: 'ServiceUnavailableException',
      487: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates phone number details, such as product type or calling name, for the specified phone number ID. You can update one phone number detail at a time. For example, you can update either the product type or the calling name in one action.</p> <p>For toll-free numbers, you cannot use the Amazon Chime Business Calling product type. For numbers outside the U.S., you must use the Amazon Chime SIP Media Application Dial-In product type.</p> <p>Updates to outbound calling names can take 72 hours to complete. Pending updates to outbound calling names must be complete before you can request another update.</p>',
      operationId: 'UpdatePhoneNumber',
    },
  })
  .delete('/phone-numbers/:phoneNumberId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PhoneNumbersModel.DeletePhoneNumberParams,
    headers: PhoneNumbersModel.DeletePhoneNumberHeaders,
    response: {
      204: t.Void(),
      480: 'UnauthorizedClientException',
      481: 'NotFoundException',
      482: 'ForbiddenException',
      483: 'BadRequestException',
      484: 'ThrottledClientException',
      485: 'ServiceUnavailableException',
      486: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Moves the specified phone number into the <b>Deletion queue</b>. A phone number must be disassociated from any users or Amazon Chime Voice Connectors before it can be deleted.</p> <p>Deleted phone numbers remain in the <b>Deletion queue</b> for 7 days before they are deleted permanently.</p>',
      operationId: 'DeletePhoneNumber',
    },
  })
  .get('/phone-numbers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PhoneNumbersModel.ListPhoneNumbersQuery,
    headers: PhoneNumbersModel.ListPhoneNumbersHeaders,
    response: {
      200: 'ListPhoneNumbersResponse',
      480: 'UnauthorizedClientException',
      481: 'ForbiddenException',
      482: 'BadRequestException',
      483: 'NotFoundException',
      484: 'ThrottledClientException',
      485: 'ServiceUnavailableException',
      486: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        'Lists the phone numbers for the specified Amazon Chime account, Amazon Chime user, Amazon Chime Voice Connector, or Amazon Chime Voice Connector group.',
      operationId: 'ListPhoneNumbers',
    },
  })
