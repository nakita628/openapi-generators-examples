import { initTRPC } from '@trpc/server'
import { balanceOverviewRouter } from './balance-overview'
import { balanceTransfersRouter } from './balance-transfers'

const t = initTRPC.create()

export const appRouter = t.router({
  balanceOverview: balanceOverviewRouter,
  balanceTransfers: balanceTransfersRouter,
})
