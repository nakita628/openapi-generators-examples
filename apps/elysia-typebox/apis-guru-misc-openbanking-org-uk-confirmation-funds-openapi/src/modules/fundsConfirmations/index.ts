import { Elysia, t } from 'elysia'
import { OBFundsConfirmation1Schema } from '../../components/schemas'
import { FundsConfirmationsModel } from './model'

export const fundsConfirmations = new Elysia()
  .model({ OBFundsConfirmation1: OBFundsConfirmation1Schema })
  .post('/funds-confirmations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: FundsConfirmationsModel.CreateFundsConfirmationsHeaders,
    body: 'OBFundsConfirmation1',
    response: {
      201: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      406: t.Void(),
      415: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Funds Confirmations'],
      summary: 'Create Funds Confirmation',
      operationId: 'CreateFundsConfirmations',
      security: [{ PSUOAuth2Security: ['fundsconfirmations'] }],
    },
  })
