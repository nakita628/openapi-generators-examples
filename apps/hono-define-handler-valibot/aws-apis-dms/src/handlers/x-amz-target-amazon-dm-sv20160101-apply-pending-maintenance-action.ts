import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101ApplyPendingMaintenanceActionHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101ApplyPendingMaintenanceActionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.ApplyPendingMaintenanceAction',
  postXAmzTargetAmazonDMSv20160101ApplyPendingMaintenanceActionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
