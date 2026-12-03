import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BadRequestExceptionSchema,
  E164PhoneNumberSchema,
  E164PhoneNumberListSchema,
  ForbiddenExceptionSchema,
  SearchAvailablePhoneNumbersResponseSchema,
  ServiceFailureExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StringSchema,
  ThrottledClientExceptionSchema,
  UnauthorizedClientExceptionSchema,
} from '../../components/schemas'
import { SearchTypePhoneNumbersModel } from './model'

export const searchTypePhoneNumbers = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    BadRequestException: BadRequestExceptionSchema,
    E164PhoneNumber: E164PhoneNumberSchema,
    E164PhoneNumberList: E164PhoneNumberListSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    SearchAvailablePhoneNumbersResponse: SearchAvailablePhoneNumbersResponseSchema,
    ServiceFailureException: ServiceFailureExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    String: StringSchema,
    ThrottledClientException: ThrottledClientExceptionSchema,
    UnauthorizedClientException: UnauthorizedClientExceptionSchema,
  })
  .get('/search#type=phone-numbers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SearchTypePhoneNumbersModel.SearchAvailablePhoneNumbersQuery,
    headers: SearchTypePhoneNumbersModel.SearchAvailablePhoneNumbersHeaders,
    response: {
      200: 'SearchAvailablePhoneNumbersResponse',
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'AccessDeniedException',
      483: 'UnauthorizedClientException',
      484: 'ThrottledClientException',
      485: 'ServiceUnavailableException',
      486: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        'Searches for phone numbers that can be ordered. For US numbers, provide at least one of the following search filters: <code>AreaCode</code>, <code>City</code>, <code>State</code>, or <code>TollFreePrefix</code>. If you provide <code>City</code>, you must also provide <code>State</code>. Numbers outside the US only support the <code>PhoneNumberType</code> filter, which you must use.',
      operationId: 'SearchAvailablePhoneNumbers',
    },
  })
