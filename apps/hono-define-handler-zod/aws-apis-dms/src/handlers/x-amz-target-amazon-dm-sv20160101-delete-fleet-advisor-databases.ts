import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorDatabasesHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DeleteFleetAdvisorDatabasesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorDatabases',
  postXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorDatabasesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
