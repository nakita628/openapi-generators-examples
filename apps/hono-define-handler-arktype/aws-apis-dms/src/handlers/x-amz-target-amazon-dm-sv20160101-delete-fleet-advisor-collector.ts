import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorCollectorHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101DeleteFleetAdvisorCollectorHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorCollector',
  postXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorCollectorHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
