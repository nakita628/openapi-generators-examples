import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101BatchStartRecommendationsHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101BatchStartRecommendationsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.BatchStartRecommendations',
  postXAmzTargetAmazonDMSv20160101BatchStartRecommendationsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
