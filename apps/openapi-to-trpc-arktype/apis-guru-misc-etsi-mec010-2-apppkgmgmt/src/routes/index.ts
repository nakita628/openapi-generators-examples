import { initTRPC } from '@trpc/server'
import { appPackagesRouter } from './app-packages'
import { onboardedAppPackagesRouter } from './onboarded-app-packages'
import { subscriptionsRouter } from './subscriptions'
import { userDefinedNotificationRouter } from './user-defined-notification'

const t = initTRPC.create()

export const appRouter = t.router({
  appPackages: appPackagesRouter,
  onboardedAppPackages: onboardedAppPackagesRouter,
  subscriptions: subscriptionsRouter,
  userDefinedNotification: userDefinedNotificationRouter,
})
