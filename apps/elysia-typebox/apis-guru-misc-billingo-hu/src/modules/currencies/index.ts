import { Elysia } from 'elysia'
import {
  ClientErrorSchema,
  ClientErrorResponseSchema,
  ConversationRateSchema,
  CurrencySchema,
  ServerErrorSchema,
  ServerErrorResponseSchema,
  ValidationErrorSchema,
  ValidationErrorResponseSchema,
} from '../../components/schemas'
import { CurrenciesModel } from './model'

export const currencies = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    ClientErrorResponse: ClientErrorResponseSchema,
    ConversationRate: ConversationRateSchema,
    Currency: CurrencySchema,
    ServerError: ServerErrorSchema,
    ServerErrorResponse: ServerErrorResponseSchema,
    ValidationError: ValidationErrorSchema,
    ValidationErrorResponse: ValidationErrorResponseSchema,
  })
  .get('/currencies', ({ query }) => { throw new Error('Not implemented') }, {
    query: CurrenciesModel.GetConversionRateQuery,
    response: {
      200: 'ConversationRate',
      400: 'ClientErrorResponse',
      401: 'ClientErrorResponse',
      422: 'ValidationErrorResponse',
      500: 'ServerErrorResponse',
    },
    detail: {
      tags: ['Currency'],
      summary: 'Get currencies exchange rate.',
      description: 'Return with the exchange value of given currencies.',
      operationId: 'GetConversionRate',
    },
  })
