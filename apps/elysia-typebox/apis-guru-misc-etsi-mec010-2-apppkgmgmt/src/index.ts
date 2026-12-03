import { Elysia } from 'elysia'
import { appPackages } from './modules/appPackages'
import { onboardedAppPackages } from './modules/onboardedAppPackages'
import { subscriptions } from './modules/subscriptions'
import { userDefinedNotification } from './modules/userDefinedNotification'

export const app = new Elysia()
  .use(appPackages)
  .use(onboardedAppPackages)
  .use(subscriptions)
  .use(userDefinedNotification)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
