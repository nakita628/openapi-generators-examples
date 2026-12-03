import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { notificationsRouter } from './notifications'
import { updateRouter } from './update'
import { statusRouter } from './status'
import { settingsRouter } from './settings'
import { topicsRouter } from './topics'

const t = initTRPC.create()

export const appRouter = t.router({
  root: rootRouter,
  notifications: notificationsRouter,
  update: updateRouter,
  status: statusRouter,
  settings: settingsRouter,
  topics: topicsRouter,
})
