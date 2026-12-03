import { Elysia } from 'elysia'
import {
  PriceSchema,
  SettlementReportSchema,
  SettlementTransactionSchema,
  SettlementTransactionAmountSchema,
  SettlementTransactionAmountCommissionSchema,
  SettlementTransactionIdentifiersSchema,
  SettlementTransactionTransactionSchema,
  SettlementreportsListResponseSchema,
  SettlementtransactionsListResponseSchema,
} from '../../components/schemas'
import { SettlementreportsModel } from './model'

export const settlementreports = new Elysia()
  .model({
    Price: PriceSchema,
    SettlementReport: SettlementReportSchema,
    SettlementTransaction: SettlementTransactionSchema,
    SettlementTransactionAmount: SettlementTransactionAmountSchema,
    SettlementTransactionAmountCommission: SettlementTransactionAmountCommissionSchema,
    SettlementTransactionIdentifiers: SettlementTransactionIdentifiersSchema,
    SettlementTransactionTransaction: SettlementTransactionTransactionSchema,
    SettlementreportsListResponse: SettlementreportsListResponseSchema,
    SettlementtransactionsListResponse: SettlementtransactionsListResponseSchema,
  })
  .get('/:cssGroupId/settlementreports', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SettlementreportsModel.contentSettlementreportsListParams,
    query: SettlementreportsModel.contentSettlementreportsListQuery,
    response: { 200: 'SettlementreportsListResponse' },
    detail: {
      tags: ['settlementreports'],
      description: 'Retrieves a list of settlement reports from your Merchant Center account.',
      operationId: 'content.settlementreports.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:cssGroupId/settlementreports/:settlementId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SettlementreportsModel.contentSettlementreportsGetParams,
    query: SettlementreportsModel.contentSettlementreportsGetQuery,
    response: { 200: 'SettlementReport' },
    detail: {
      tags: ['settlementreports'],
      description: 'Retrieves a settlement report from your Merchant Center account.',
      operationId: 'content.settlementreports.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:cssGroupId/settlementreports/:settlementId/transactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SettlementreportsModel.contentSettlementtransactionsListParams,
    query: SettlementreportsModel.contentSettlementtransactionsListQuery,
    response: { 200: 'SettlementtransactionsListResponse' },
    detail: {
      tags: ['settlementtransactions'],
      description: 'Retrieves a list of transactions for the settlement.',
      operationId: 'content.settlementtransactions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
