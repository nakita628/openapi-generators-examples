import { Elysia } from 'elysia'
import {
  ApiErrorSchema,
  CountryCodeSchema,
  CountryCodeIso3Schema,
  CountryCodeIso3NonSupportedSchema,
  CountryCodeIso3SupportedSchema,
  CountryCodeNonSupportedSchema,
  CountryCodeSupportedSchema,
  CountryDefinitionSchema,
  CountryDefinitionTaxModeSchema,
  CurrencyCodeSchema,
  CurrencyCodePayoutSchema,
  ErrorItemSchema,
  ErrorResponseSchema,
  ErrorResponseTypeSchema,
  MetaSchema,
} from '../../components/schemas'
import { CountriesModel } from './model'

export const countries = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    CountryCode: CountryCodeSchema,
    CountryCodeIso3: CountryCodeIso3Schema,
    CountryCodeIso3NonSupported: CountryCodeIso3NonSupportedSchema,
    CountryCodeIso3Supported: CountryCodeIso3SupportedSchema,
    CountryCodeNonSupported: CountryCodeNonSupportedSchema,
    CountryCodeSupported: CountryCodeSupportedSchema,
    CountryDefinition: CountryDefinitionSchema,
    CountryDefinitionTaxMode: CountryDefinitionTaxModeSchema,
    CurrencyCode: CurrencyCodeSchema,
    CurrencyCodePayout: CurrencyCodePayoutSchema,
    ErrorItem: ErrorItemSchema,
    ErrorResponse: ErrorResponseSchema,
    ErrorResponseType: ErrorResponseTypeSchema,
    Meta: MetaSchema,
  })
  .get('/countries', () => { throw new Error('Not implemented') }, {
    response: { 200: CountriesModel.listCountriesResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Countries'],
      summary: 'List Paddle countries',
      description:
        'Returns a list of countries known to the Paddle platform, including the currency used for\nautomatic price conversion and whether Paddle supports sales to customers there.\n\nThe response is not paginated.',
      operationId: 'list-countries',
    },
  })
