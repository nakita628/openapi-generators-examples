import { Elysia } from 'elysia'
import {
  ListBalanceTransfersResponseSchema,
  TransferBalanceOrCreditRequestSchema,
  TransferBalanceResponseSchema,
  UnprovisionedErrorResponseSchema,
} from '../../components/schemas'
import { BalanceTransfersModel } from './model'

export const balanceTransfers = new Elysia()
  .model({
    ListBalanceTransfersResponse: ListBalanceTransfersResponseSchema,
    TransferBalanceOrCreditRequest: TransferBalanceOrCreditRequestSchema,
    TransferBalanceResponse: TransferBalanceResponseSchema,
    UnprovisionedErrorResponse: UnprovisionedErrorResponseSchema,
  })
  .get('/:api_key/balance-transfers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BalanceTransfersModel.retrieveBalanceTransfersParams,
    query: BalanceTransfersModel.retrieveBalanceTransfersQuery,
    response: {
      200: 'ListBalanceTransfersResponse',
      401: BalanceTransfersModel.retrieveBalanceTransfersResponse401,
      403: 'UnprovisionedErrorResponse',
      404: BalanceTransfersModel.retrieveBalanceTransfersResponse404,
    },
    detail: {
      tags: ['Transfers'],
      summary: 'Retrieve list of balance transfers',
      description:
        'Retrieve a list of balance transfers that have taken place for a primary account within a specified time period.\n',
      operationId: 'retrieveBalanceTransfers',
      security: [{ basicAuth: [] }],
    },
  })
  .post('/:api_key/balance-transfers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BalanceTransfersModel.transferBalanceParams,
    body: 'TransferBalanceOrCreditRequest',
    response: {
      200: 'TransferBalanceResponse',
      401: BalanceTransfersModel.transferBalanceResponse401,
      403: 'UnprovisionedErrorResponse',
      404: BalanceTransfersModel.transferBalanceResponse404,
      422: BalanceTransfersModel.transferBalanceResponse422,
    },
    detail: {
      tags: ['Transfers'],
      summary: 'Transfer balance',
      description:
        'Transfer balance between a primary account and one of its subaccounts. Note that balance_available_for_transfer = |account_balance - credit_limit| of the source account.\n',
      operationId: 'transferBalance',
      security: [{ basicAuth: [] }],
    },
  })
