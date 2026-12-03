import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DescribePendingMaintenanceActionsHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DescribePendingMaintenanceActionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribePendingMaintenanceActions',
  postXAmzTargetAmazonDMSv20160101DescribePendingMaintenanceActionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
