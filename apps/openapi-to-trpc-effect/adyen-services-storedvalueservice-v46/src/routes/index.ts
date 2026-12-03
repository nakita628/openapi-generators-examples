import { initTRPC } from '@trpc/server'
import { changeStatusRouter } from './change-status'
import { checkBalanceRouter } from './check-balance'
import { issueRouter } from './issue'
import { loadRouter } from './load'
import { mergeBalanceRouter } from './merge-balance'
import { voidTransactionRouter } from './void-transaction'

const t = initTRPC.create()

export const appRouter = t.router({
  changeStatus: changeStatusRouter,
  checkBalance: checkBalanceRouter,
  issue: issueRouter,
  load: loadRouter,
  mergeBalance: mergeBalanceRouter,
  voidTransaction: voidTransactionRouter,
})
