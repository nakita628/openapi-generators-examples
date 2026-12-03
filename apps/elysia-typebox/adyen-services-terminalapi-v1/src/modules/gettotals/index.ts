import { Elysia } from 'elysia'
import {
  ErrorConditionSchema,
  GetTotalsRequestSchema,
  GetTotalsResponseSchema,
  PaymentInstrumentTypeSchema,
  PaymentTotalsSchema,
  ResponseSchema,
  ResultSchema,
  TotalDetailsSchema,
  TotalFilterSchema,
  TransactionTotalsSchema,
  TransactionTypeSchema,
} from '../../components/schemas'
import { GettotalsModel } from './model'

export const gettotals = new Elysia()
  .model({
    ErrorCondition: ErrorConditionSchema,
    GetTotalsRequest: GetTotalsRequestSchema,
    GetTotalsResponse: GetTotalsResponseSchema,
    PaymentInstrumentType: PaymentInstrumentTypeSchema,
    PaymentTotals: PaymentTotalsSchema,
    Response: ResponseSchema,
    Result: ResultSchema,
    TotalDetails: TotalDetailsSchema,
    TotalFilter: TotalFilterSchema,
    TransactionTotals: TransactionTotalsSchema,
    TransactionType: TransactionTypeSchema,
  })
  .post('/gettotals', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GetTotalsRequest',
    response: { 200: 'GetTotalsResponse' },
    detail: {
      tags: [],
      summary: 'GetTotals Request',
      description:
        'It conveys information from the Sale System related to the scope and the format of the totals to be computed by the POI System.\nContent of the Get Totals Request message.',
      operationId: 'postGettotals',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
