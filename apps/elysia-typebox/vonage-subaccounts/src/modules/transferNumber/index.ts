import { Elysia } from 'elysia'
import {
  InvalidNumberTransferErrorResponseSchema,
  ShortcodeNotFoundSchema,
  TransferNumberRequestSchema,
  TransferNumberResponseSchema,
  UnprovisionedErrorResponseSchema,
} from '../../components/schemas'
import { TransferNumberModel } from './model'

export const transferNumber = new Elysia()
  .model({
    InvalidNumberTransferErrorResponse: InvalidNumberTransferErrorResponseSchema,
    ShortcodeNotFound: ShortcodeNotFoundSchema,
    TransferNumberRequest: TransferNumberRequestSchema,
    TransferNumberResponse: TransferNumberResponseSchema,
    UnprovisionedErrorResponse: UnprovisionedErrorResponseSchema,
  })
  .post('/:api_key/transfer-number', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TransferNumberModel.transferNumberParams,
    body: 'TransferNumberRequest',
    response: {
      200: 'TransferNumberResponse',
      401: TransferNumberModel.transferNumberResponse401,
      403: TransferNumberModel.transferNumberResponse403,
      404: TransferNumberModel.transferNumberResponse404,
      409: TransferNumberModel.transferNumberResponse409,
      422: TransferNumberModel.transferNumberResponse422,
    },
    detail: {
      tags: ['Transfers'],
      summary: 'Transfer number',
      description: 'Transfer number from one account to another.\n',
      operationId: 'transferNumber',
      security: [{ basicAuth: [] }],
    },
  })
