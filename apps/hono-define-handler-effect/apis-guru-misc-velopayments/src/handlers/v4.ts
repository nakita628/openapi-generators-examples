import { Hono } from 'hono'
import {
  getV4PayeesHandler,
  postV4PayeesHandler,
  getV4PayeesBatchBatchIdHandler,
  getV4PayeesDeltasHandler,
  getV4PayeesPayorsPayorIdInvitationStatusHandler,
  getV4PayeesPayeeIdHandler,
  deleteV4PayeesPayeeIdHandler,
  postV4PayeesPayeeIdInviteHandler,
  postV4PayeesPayeeIdPayeeDetailsUpdateHandler,
  postV4PayeesPayeeIdRemoteIdUpdateHandler,
  getV4PaymentauditFundingsHandler,
  getV4PaymentauditPaymentsHandler,
  getV4PaymentauditPaymentsPaymentIdHandler,
  getV4PaymentauditPayoutStatisticsHandler,
  getV4PaymentauditPayoutsHandler,
  getV4PaymentauditPayoutsPayoutIdHandler,
  getV4PaymentauditTransactionsHandler,
  getV4PaymentsDeltasHandler,
} from '../routes'

export const v4Handler = new Hono()
  .get(
    '/v4/payees',
    getV4PayeesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/payees',
    postV4PayeesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/payees/batch/:batchId',
    getV4PayeesBatchBatchIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/payees/deltas',
    getV4PayeesDeltasHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/payees/payors/:payorId/invitationStatus',
    getV4PayeesPayorsPayorIdInvitationStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/payees/:payeeId',
    getV4PayeesPayeeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/payees/:payeeId',
    deleteV4PayeesPayeeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/payees/:payeeId/invite',
    postV4PayeesPayeeIdInviteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/payees/:payeeId/payeeDetailsUpdate',
    postV4PayeesPayeeIdPayeeDetailsUpdateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/payees/:payeeId/remoteIdUpdate',
    postV4PayeesPayeeIdRemoteIdUpdateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/paymentaudit/fundings',
    getV4PaymentauditFundingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/paymentaudit/payments',
    getV4PaymentauditPaymentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/paymentaudit/payments/:paymentId',
    getV4PaymentauditPaymentsPaymentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/paymentaudit/payoutStatistics',
    getV4PaymentauditPayoutStatisticsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/paymentaudit/payouts',
    getV4PaymentauditPayoutsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/paymentaudit/payouts/:payoutId',
    getV4PaymentauditPayoutsPayoutIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/paymentaudit/transactions',
    getV4PaymentauditTransactionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/payments/deltas',
    getV4PaymentsDeltasHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
