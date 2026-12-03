import { Elysia } from 'elysia'
import {
  AmountSchema,
  CalculateRateRequestSchema,
  CalculateRateRequestItemSchema,
  CalculateRateResponseSchema,
  CalculateRateResponseItemSchema,
  DefaultErrorResponseEntitySchema,
  ExchangeSideSchema,
  InvalidFieldSchema,
  RateTypeSchema,
} from '../../components/schemas'
import { RatesModel } from './model'

export const rates = new Elysia()
  .model({
    Amount: AmountSchema,
    CalculateRateRequest: CalculateRateRequestSchema,
    CalculateRateRequestItem: CalculateRateRequestItemSchema,
    CalculateRateResponse: CalculateRateResponseSchema,
    CalculateRateResponseItem: CalculateRateResponseItemSchema,
    DefaultErrorResponseEntity: DefaultErrorResponseEntitySchema,
    ExchangeSide: ExchangeSideSchema,
    InvalidField: InvalidFieldSchema,
    RateType: RateTypeSchema,
  })
  .post('/rates/calculate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CalculateRateRequest',
    response: {
      200: 'CalculateRateResponse',
      401: 'DefaultErrorResponseEntity',
      403: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Rates'],
      summary: 'Calculate amount in a different currency',
      description:
        'Returns the calculated amounts and rates required to convert the currency of a transaction.',
      operationId: 'post-rates-calculate',
    },
  })
