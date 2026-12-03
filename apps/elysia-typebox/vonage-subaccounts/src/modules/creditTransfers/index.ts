import { Elysia } from 'elysia'
import {
  ListCreditTransfersResponseSchema,
  TransferBalanceOrCreditRequestSchema,
  TransferCreditResponseSchema,
  UnprovisionedErrorResponseSchema,
} from '../../components/schemas'
import { CreditTransfersModel } from './model'

export const creditTransfers = new Elysia()
  .model({
    ListCreditTransfersResponse: ListCreditTransfersResponseSchema,
    TransferBalanceOrCreditRequest: TransferBalanceOrCreditRequestSchema,
    TransferCreditResponse: TransferCreditResponseSchema,
    UnprovisionedErrorResponse: UnprovisionedErrorResponseSchema,
  })
  .get('/:api_key/credit-transfers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CreditTransfersModel.retrieveCreditTransfersParams,
    query: CreditTransfersModel.retrieveCreditTransfersQuery,
    response: {
      200: 'ListCreditTransfersResponse',
      401: CreditTransfersModel.retrieveCreditTransfersResponse401,
      403: 'UnprovisionedErrorResponse',
      404: CreditTransfersModel.retrieveCreditTransfersResponse404,
    },
    detail: {
      tags: ['Transfers'],
      summary: 'Retrieve list of credit transfers',
      description:
        'Retrieve a list of credit transfers that have taken place for a primary account within a specified time period.\n',
      operationId: 'retrieveCreditTransfers',
      security: [{ basicAuth: [] }],
    },
  })
  .post('/:api_key/credit-transfers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CreditTransfersModel.transferCreditParams,
    body: 'TransferBalanceOrCreditRequest',
    response: {
      200: 'TransferCreditResponse',
      401: CreditTransfersModel.transferCreditResponse401,
      403: 'UnprovisionedErrorResponse',
      404: CreditTransfersModel.transferCreditResponse404,
      422: CreditTransfersModel.transferCreditResponse422,
    },
    detail: {
      tags: ['Transfers'],
      summary: 'Transfer credit',
      description: 'Transfer credit limit between a primary account and one of its subaccounts.\n',
      operationId: 'transferCredit',
      security: [{ basicAuth: [] }],
    },
  })
