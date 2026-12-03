import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemasHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DescribeFleetAdvisorSchemasHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemas',
  postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemasHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
