import { Hono } from 'hono'
import { postXAmzTargetOpsWorksCMV20161101StartMaintenanceHandler } from '../routes'

export const xAmzTargetOpsWorksCmV20161101StartMaintenanceHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorksCM_V2016_11_01.StartMaintenance',
  postXAmzTargetOpsWorksCMV20161101StartMaintenanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
