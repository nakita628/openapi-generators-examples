import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemaObjectSummaryHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DescribeFleetAdvisorSchemaObjectSummaryHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary',
    postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemaObjectSummaryHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
