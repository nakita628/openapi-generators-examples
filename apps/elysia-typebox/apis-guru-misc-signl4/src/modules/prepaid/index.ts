import { Elysia } from 'elysia'
import {
  ErrorResponseContentSchema,
  ErrorResponseContentBaseSchema,
  PrepaidBalanceInfoSchema,
  PrepaidSettingsInfoSchema,
  PrepaidTransactionInfoSchema,
} from '../../components/schemas'
import { PrepaidModel } from './model'

export const prepaid = new Elysia()
  .model({
    ErrorResponseContent: ErrorResponseContentSchema,
    ErrorResponseContentBase: ErrorResponseContentBaseSchema,
    PrepaidBalanceInfo: PrepaidBalanceInfoSchema,
    PrepaidSettingsInfo: PrepaidSettingsInfoSchema,
    PrepaidTransactionInfo: PrepaidTransactionInfoSchema,
  })
  .get('/prepaid/balance', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'PrepaidBalanceInfo',
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Prepaid'],
      summary: "Get your subscription's current prepaid balance.",
      operationId: 'getPrepaidBalance',
    },
  })
  .get('/prepaid/settings', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'PrepaidSettingsInfo',
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Prepaid'],
      summary: "Get your subscription's current prepaid settings.",
      operationId: 'getPrepaidSettings',
    },
  })
  .put('/prepaid/settings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PrepaidSettingsInfo',
    response: {
      200: 'PrepaidSettingsInfo',
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Prepaid'],
      summary: "Update your subscription's current prepaid settings.",
      operationId: 'putPrepaidSettings',
    },
  })
  .get('/prepaid/transactions', () => { throw new Error('Not implemented') }, {
    response: {
      200: PrepaidModel.getPrepaidTransactionsResponse200,
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Prepaid'],
      summary: "Get your subscription's prepaid transactions.",
      operationId: 'getPrepaidTransactions',
    },
  })
