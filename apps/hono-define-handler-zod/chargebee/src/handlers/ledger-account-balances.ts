import { Hono } from 'hono'
import {
  postLedgerAccountBalancesUpdateOverdraftLimitHandler,
  getLedgerAccountBalancesHandler,
} from '../routes'

export const ledgerAccountBalancesHandler = new Hono()
  .post(
    '/ledger_account_balances/update_overdraft_limit',
    postLedgerAccountBalancesUpdateOverdraftLimitHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ledger_account_balances',
    getLedgerAccountBalancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
