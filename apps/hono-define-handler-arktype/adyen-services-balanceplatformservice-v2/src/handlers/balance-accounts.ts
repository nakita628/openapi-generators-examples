import { Hono } from 'hono'
import {
  postBalanceAccountsHandler,
  getBalanceAccountsBalanceAccountIdSweepsHandler,
  postBalanceAccountsBalanceAccountIdSweepsHandler,
  getBalanceAccountsBalanceAccountIdSweepsSweepIdHandler,
  deleteBalanceAccountsBalanceAccountIdSweepsSweepIdHandler,
  patchBalanceAccountsBalanceAccountIdSweepsSweepIdHandler,
  getBalanceAccountsIdHandler,
  patchBalanceAccountsIdHandler,
  getBalanceAccountsIdPaymentInstrumentsHandler,
  getBalanceAccountsIdTransactionRulesHandler,
  getBalanceAccountsBalanceAccountIdPayoutSchedulesHandler,
  postBalanceAccountsBalanceAccountIdPayoutSchedulesHandler,
  getBalanceAccountsBalanceAccountIdPayoutSchedulesIdHandler,
  deleteBalanceAccountsBalanceAccountIdPayoutSchedulesIdHandler,
  patchBalanceAccountsBalanceAccountIdPayoutSchedulesIdHandler,
  getBalanceAccountsBalanceAccountIdPayoutSchedulesIdExecutionsHandler,
  getBalanceAccountsBalanceAccountIdRecurringTopUpsHandler,
  postBalanceAccountsBalanceAccountIdRecurringTopUpsHandler,
  deleteBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpIdHandler,
  patchBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpIdHandler,
  getBalanceAccountsBalanceAccountIdSweepsSweepIdExecutionsHandler,
  getBalanceAccountsIdTransferLimitsHandler,
  postBalanceAccountsIdTransferLimitsHandler,
  postBalanceAccountsIdTransferLimitsApproveHandler,
  getBalanceAccountsIdTransferLimitsCurrentHandler,
  getBalanceAccountsIdTransferLimitsTransferLimitIdHandler,
  deleteBalanceAccountsIdTransferLimitsTransferLimitIdHandler,
} from '../routes'

export const balanceAccountsHandler = new Hono()
  .post(
    '/balanceAccounts',
    postBalanceAccountsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/balanceAccounts/:balanceAccountId/sweeps',
    getBalanceAccountsBalanceAccountIdSweepsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/balanceAccounts/:balanceAccountId/sweeps',
    postBalanceAccountsBalanceAccountIdSweepsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/balanceAccounts/:balanceAccountId/sweeps/:sweepId',
    getBalanceAccountsBalanceAccountIdSweepsSweepIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/balanceAccounts/:balanceAccountId/sweeps/:sweepId',
    deleteBalanceAccountsBalanceAccountIdSweepsSweepIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/balanceAccounts/:balanceAccountId/sweeps/:sweepId',
    patchBalanceAccountsBalanceAccountIdSweepsSweepIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/balanceAccounts/:id',
    getBalanceAccountsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/balanceAccounts/:id',
    patchBalanceAccountsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/balanceAccounts/:id/paymentInstruments',
    getBalanceAccountsIdPaymentInstrumentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/balanceAccounts/:id/transactionRules',
    getBalanceAccountsIdTransactionRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/balanceAccounts/:balanceAccountId/payoutSchedules',
    getBalanceAccountsBalanceAccountIdPayoutSchedulesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/balanceAccounts/:balanceAccountId/payoutSchedules',
    postBalanceAccountsBalanceAccountIdPayoutSchedulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/balanceAccounts/:balanceAccountId/payoutSchedules/:id',
    getBalanceAccountsBalanceAccountIdPayoutSchedulesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/balanceAccounts/:balanceAccountId/payoutSchedules/:id',
    deleteBalanceAccountsBalanceAccountIdPayoutSchedulesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/balanceAccounts/:balanceAccountId/payoutSchedules/:id',
    patchBalanceAccountsBalanceAccountIdPayoutSchedulesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/balanceAccounts/:balanceAccountId/payoutSchedules/:id/executions',
    getBalanceAccountsBalanceAccountIdPayoutSchedulesIdExecutionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/balanceAccounts/:balanceAccountId/recurringTopUps',
    getBalanceAccountsBalanceAccountIdRecurringTopUpsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/balanceAccounts/:balanceAccountId/recurringTopUps',
    postBalanceAccountsBalanceAccountIdRecurringTopUpsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/balanceAccounts/:balanceAccountId/recurringTopUps/:topUpId',
    deleteBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/balanceAccounts/:balanceAccountId/recurringTopUps/:topUpId',
    patchBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/balanceAccounts/:balanceAccountId/sweeps/:sweepId/executions',
    getBalanceAccountsBalanceAccountIdSweepsSweepIdExecutionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/balanceAccounts/:id/transferLimits',
    getBalanceAccountsIdTransferLimitsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/balanceAccounts/:id/transferLimits',
    postBalanceAccountsIdTransferLimitsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/balanceAccounts/:id/transferLimits/approve',
    postBalanceAccountsIdTransferLimitsApproveHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/balanceAccounts/:id/transferLimits/current',
    getBalanceAccountsIdTransferLimitsCurrentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/balanceAccounts/:id/transferLimits/:transferLimitId',
    getBalanceAccountsIdTransferLimitsTransferLimitIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/balanceAccounts/:id/transferLimits/:transferLimitId',
    deleteBalanceAccountsIdTransferLimitsTransferLimitIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
