import { initTRPC } from '@trpc/server'
import { createPermitRouter } from './create-permit'
import { disableRouter } from './disable'
import { disablePermitRouter } from './disable-permit'
import { listRecurringDetailsRouter } from './list-recurring-details'
import { notifyShopperRouter } from './notify-shopper'
import { scheduleAccountUpdaterRouter } from './schedule-account-updater'

const t = initTRPC.create()

export const appRouter = t.router({
  createPermit: createPermitRouter,
  disable: disableRouter,
  disablePermit: disablePermitRouter,
  listRecurringDetails: listRecurringDetailsRouter,
  notifyShopper: notifyShopperRouter,
  scheduleAccountUpdater: scheduleAccountUpdaterRouter,
})
