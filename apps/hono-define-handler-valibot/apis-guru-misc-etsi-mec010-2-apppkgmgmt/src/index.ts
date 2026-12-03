import { Hono } from 'hono'
import {
  appPackagesHandler,
  onboardedAppPackagesHandler,
  subscriptionsHandler,
  userDefinedNotificationHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', appPackagesHandler)
  .route('/', onboardedAppPackagesHandler)
  .route('/', subscriptionsHandler)
  .route('/', userDefinedNotificationHandler)

export default app
