import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  Alpha2CountryCodeSchema,
  BadRequestExceptionSchema,
  ForbiddenExceptionSchema,
  ListSupportedPhoneNumberCountriesResponseSchema,
  PhoneNumberCountriesListSchema,
  PhoneNumberCountrySchema,
  PhoneNumberTypeSchema,
  PhoneNumberTypeListSchema,
  ServiceFailureExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThrottledClientExceptionSchema,
  UnauthorizedClientExceptionSchema,
} from '../../components/schemas'
import { PhoneNumberCountriesProductTypeModel } from './model'

export const phoneNumberCountriesProductType = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Alpha2CountryCode: Alpha2CountryCodeSchema,
    BadRequestException: BadRequestExceptionSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    ListSupportedPhoneNumberCountriesResponse: ListSupportedPhoneNumberCountriesResponseSchema,
    PhoneNumberCountriesList: PhoneNumberCountriesListSchema,
    PhoneNumberCountry: PhoneNumberCountrySchema,
    PhoneNumberType: PhoneNumberTypeSchema,
    PhoneNumberTypeList: PhoneNumberTypeListSchema,
    ServiceFailureException: ServiceFailureExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottledClientException: ThrottledClientExceptionSchema,
    UnauthorizedClientException: UnauthorizedClientExceptionSchema,
  })
  .get('/phone-number-countries#product-type', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PhoneNumberCountriesProductTypeModel.ListSupportedPhoneNumberCountriesQuery,
    headers: PhoneNumberCountriesProductTypeModel.ListSupportedPhoneNumberCountriesHeaders,
    response: {
      200: 'ListSupportedPhoneNumberCountriesResponse',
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
      description: 'Lists supported phone number countries.',
      operationId: 'ListSupportedPhoneNumberCountries',
    },
  })
