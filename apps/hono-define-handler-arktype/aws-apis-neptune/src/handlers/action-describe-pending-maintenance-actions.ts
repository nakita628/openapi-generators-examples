import { Hono } from 'hono'
import {
  getActionDescribePendingMaintenanceActionsHandler,
  postActionDescribePendingMaintenanceActionsHandler,
} from '../routes'

export const actionDescribePendingMaintenanceActionsHandler = new Hono()
  .get(
    '/#Action=DescribePendingMaintenanceActions',
    getActionDescribePendingMaintenanceActionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribePendingMaintenanceActions',
    postActionDescribePendingMaintenanceActionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
