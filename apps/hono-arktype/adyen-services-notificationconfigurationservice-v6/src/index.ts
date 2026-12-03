import { Hono } from 'hono'
import {
  createNotificationConfigurationHandler,
  deleteNotificationConfigurationsHandler,
  getNotificationConfigurationHandler,
  getNotificationConfigurationListHandler,
  testNotificationConfigurationHandler,
  updateNotificationConfigurationHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', createNotificationConfigurationHandler)
  .route('/', deleteNotificationConfigurationsHandler)
  .route('/', getNotificationConfigurationHandler)
  .route('/', getNotificationConfigurationListHandler)
  .route('/', testNotificationConfigurationHandler)
  .route('/', updateNotificationConfigurationHandler)

export default app
