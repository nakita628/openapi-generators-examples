import { Elysia } from 'elysia'
import {
  AmountSchema,
  OrderReportDisbursementSchema,
  OrderReportTransactionSchema,
  OrderreportsListDisbursementsResponseSchema,
  OrderreportsListTransactionsResponseSchema,
  PriceSchema,
  ProductAmountSchema,
} from '../../components/schemas'
import { OrderreportsModel } from './model'

export const orderreports = new Elysia()
  .model({
    Amount: AmountSchema,
    OrderReportDisbursement: OrderReportDisbursementSchema,
    OrderReportTransaction: OrderReportTransactionSchema,
    OrderreportsListDisbursementsResponse: OrderreportsListDisbursementsResponseSchema,
    OrderreportsListTransactionsResponse: OrderreportsListTransactionsResponseSchema,
    Price: PriceSchema,
    ProductAmount: ProductAmountSchema,
  })
  .get('/:merchantId/orderreports/disbursements', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrderreportsModel.contentOrderreportsListdisbursementsParams,
    query: OrderreportsModel.contentOrderreportsListdisbursementsQuery,
    response: { 200: 'OrderreportsListDisbursementsResponse' },
    detail: {
      tags: ['orderreports'],
      description: 'Retrieves a report for disbursements from your Merchant Center account.',
      operationId: 'content.orderreports.listdisbursements',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get(
    '/:merchantId/orderreports/disbursements/:disbursementId/transactions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrderreportsModel.contentOrderreportsListtransactionsParams,
      query: OrderreportsModel.contentOrderreportsListtransactionsQuery,
      response: { 200: 'OrderreportsListTransactionsResponse' },
      detail: {
        tags: ['orderreports'],
        description:
          'Retrieves a list of transactions for a disbursement from your Merchant Center account.',
        operationId: 'content.orderreports.listtransactions',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/content'],
            Oauth2c: ['https://www.googleapis.com/auth/content'],
          },
        ],
      },
    },
  )
