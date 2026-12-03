import { Hono } from 'hono'
import {
  deleteMaintenanceSubscribersTypeHandler,
  deleteMaintenanceAnalyticsTypeHandler,
  deleteMaintenanceSubscriptionsUnconfirmedHandler,
} from '../routes'

export const maintenanceHandler = new Hono()
  .delete(
    '/maintenance/subscribers/:type',
    deleteMaintenanceSubscribersTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/maintenance/analytics/:type',
    deleteMaintenanceAnalyticsTypeHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/maintenance/subscriptions/unconfirmed',
    deleteMaintenanceSubscriptionsUnconfirmedHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
