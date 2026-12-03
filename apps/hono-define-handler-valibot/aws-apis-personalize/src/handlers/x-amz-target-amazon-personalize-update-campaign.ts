import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeUpdateCampaignHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeUpdateCampaignHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.UpdateCampaign',
  postXAmzTargetAmazonPersonalizeUpdateCampaignHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
