import { Hono } from 'hono'
import {
  getV3PayeesHandler,
  postV3PayeesHandler,
  getV3PayeesBatchBatchIdHandler,
  getV3PayeesDeltasHandler,
  getV3PayeesPayorsPayorIdInvitationStatusHandler,
  getV3PayeesPayeeIdHandler,
  deleteV3PayeesPayeeIdHandler,
  postV3PayeesPayeeIdInviteHandler,
  postV3PayeesPayeeIdPayeeDetailsUpdateHandler,
  postV3PayeesPayeeIdRemoteIdUpdateHandler,
  getV3PaymentauditPaymentsHandler,
  getV3PaymentauditPaymentsPaymentIdHandler,
  getV3PaymentauditPayoutsHandler,
  getV3PaymentauditPayoutsPayoutIdHandler,
  getV3PaymentauditTransactionsHandler,
  postV3PayoutsHandler,
  getV3PayoutsPayoutIdHandler,
  postV3PayoutsPayoutIdHandler,
  deleteV3PayoutsPayoutIdHandler,
  getV3PayoutsPayoutIdPaymentsHandler,
  postV3PayoutsPayoutIdQuoteHandler,
  postV3PayoutsPayoutIdScheduleHandler,
  deleteV3PayoutsPayoutIdScheduleHandler,
  getV3SourceAccountsHandler,
  getV3SourceAccountsSourceAccountIdHandler,
  deleteV3SourceAccountsSourceAccountIdHandler,
  postV3SourceAccountsSourceAccountIdFundingRequestHandler,
  postV3SourceAccountsSourceAccountIdNotificationsHandler,
  postV3SourceAccountsSourceAccountIdTransfersHandler,
} from '../routes'

export const v3Handler = new Hono()
  .get(
    '/v3/payees',
    getV3PayeesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/payees',
    postV3PayeesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/payees/batch/:batchId',
    getV3PayeesBatchBatchIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/payees/deltas',
    getV3PayeesDeltasHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/payees/payors/:payorId/invitationStatus',
    getV3PayeesPayorsPayorIdInvitationStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/payees/:payeeId',
    getV3PayeesPayeeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3/payees/:payeeId',
    deleteV3PayeesPayeeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/payees/:payeeId/invite',
    postV3PayeesPayeeIdInviteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/payees/:payeeId/payeeDetailsUpdate',
    postV3PayeesPayeeIdPayeeDetailsUpdateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/payees/:payeeId/remoteIdUpdate',
    postV3PayeesPayeeIdRemoteIdUpdateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/paymentaudit/payments',
    getV3PaymentauditPaymentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/paymentaudit/payments/:paymentId',
    getV3PaymentauditPaymentsPaymentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/paymentaudit/payouts',
    getV3PaymentauditPayoutsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/paymentaudit/payouts/:payoutId',
    getV3PaymentauditPayoutsPayoutIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/paymentaudit/transactions',
    getV3PaymentauditTransactionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/payouts',
    postV3PayoutsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/payouts/:payoutId',
    getV3PayoutsPayoutIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/payouts/:payoutId',
    postV3PayoutsPayoutIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3/payouts/:payoutId',
    deleteV3PayoutsPayoutIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/payouts/:payoutId/payments',
    getV3PayoutsPayoutIdPaymentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/payouts/:payoutId/quote',
    postV3PayoutsPayoutIdQuoteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/payouts/:payoutId/schedule',
    postV3PayoutsPayoutIdScheduleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3/payouts/:payoutId/schedule',
    deleteV3PayoutsPayoutIdScheduleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/sourceAccounts',
    getV3SourceAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/sourceAccounts/:sourceAccountId',
    getV3SourceAccountsSourceAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3/sourceAccounts/:sourceAccountId',
    deleteV3SourceAccountsSourceAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/sourceAccounts/:sourceAccountId/fundingRequest',
    postV3SourceAccountsSourceAccountIdFundingRequestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/sourceAccounts/:sourceAccountId/notifications',
    postV3SourceAccountsSourceAccountIdNotificationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/sourceAccounts/:sourceAccountId/transfers',
    postV3SourceAccountsSourceAccountIdTransfersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
