import { Elysia } from 'elysia'
import {
  ApiErrorSchema,
  CountryCodeSupportedSchema,
  CurrencyCodeSchema,
  CurrencyDefinitionSchema,
  ErrorItemSchema,
  ErrorResponseSchema,
  ErrorResponseTypeSchema,
  MetaSchema,
} from '../../components/schemas'
import { CurrenciesModel } from './model'

export const currencies = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    CountryCodeSupported: CountryCodeSupportedSchema,
    CurrencyCode: CurrencyCodeSchema,
    CurrencyDefinition: CurrencyDefinitionSchema,
    ErrorItem: ErrorItemSchema,
    ErrorResponse: ErrorResponseSchema,
    ErrorResponseType: ErrorResponseTypeSchema,
    Meta: MetaSchema,
  })
  .get('/currencies', () => { throw new Error('Not implemented') }, {
    response: { 200: CurrenciesModel.listCurrenciesResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Currencies'],
      summary: 'List Paddle currencies',
      description:
        'Returns a list of currencies that Paddle supports, including the number of decimal places\nused and the minimum amount that Paddle can process.\n\nThe response is not paginated.',
      operationId: 'list-currencies',
    },
  })
