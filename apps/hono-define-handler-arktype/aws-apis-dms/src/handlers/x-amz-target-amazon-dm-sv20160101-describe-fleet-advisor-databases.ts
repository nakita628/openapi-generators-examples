import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorDatabasesHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DescribeFleetAdvisorDatabasesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorDatabases',
  postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorDatabasesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
