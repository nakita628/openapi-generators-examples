import { Hono } from 'hono'
import {
  getActionApplyPendingMaintenanceActionHandler,
  postActionApplyPendingMaintenanceActionHandler,
} from '../routes'

export const actionApplyPendingMaintenanceActionHandler = new Hono()
  .get(
    '/#Action=ApplyPendingMaintenanceAction',
    getActionApplyPendingMaintenanceActionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ApplyPendingMaintenanceAction',
    postActionApplyPendingMaintenanceActionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
