import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorCollectorsHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DescribeFleetAdvisorCollectorsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorCollectors',
  postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorCollectorsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
