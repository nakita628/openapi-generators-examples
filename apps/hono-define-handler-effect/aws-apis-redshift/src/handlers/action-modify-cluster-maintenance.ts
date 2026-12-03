import { Hono } from 'hono'
import {
  getActionModifyClusterMaintenanceHandler,
  postActionModifyClusterMaintenanceHandler,
} from '../routes'

export const actionModifyClusterMaintenanceHandler = new Hono()
  .get(
    '/#Action=ModifyClusterMaintenance',
    getActionModifyClusterMaintenanceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyClusterMaintenance',
    postActionModifyClusterMaintenanceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
