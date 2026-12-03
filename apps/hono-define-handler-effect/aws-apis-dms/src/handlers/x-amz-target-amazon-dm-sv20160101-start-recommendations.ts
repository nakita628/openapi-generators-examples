import { Hono } from 'hono'
import { postXAmzTargetAmazonDMSv20160101StartRecommendationsHandler } from '../routes'

export const xAmzTargetAmazonDmSv20160101StartRecommendationsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.StartRecommendations',
  postXAmzTargetAmazonDMSv20160101StartRecommendationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
