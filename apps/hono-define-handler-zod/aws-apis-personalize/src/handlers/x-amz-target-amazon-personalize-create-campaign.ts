import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeCreateCampaignHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeCreateCampaignHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.CreateCampaign',
  postXAmzTargetAmazonPersonalizeCreateCampaignHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
