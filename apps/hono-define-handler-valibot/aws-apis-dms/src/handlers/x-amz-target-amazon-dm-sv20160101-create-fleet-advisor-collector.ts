import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101CreateFleetAdvisorCollectorHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101CreateFleetAdvisorCollectorHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.CreateFleetAdvisorCollector',
  postXAmzTargetAmazonDMSv20160101CreateFleetAdvisorCollectorHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
