import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeDeleteCampaignHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeDeleteCampaignHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DeleteCampaign',
  postXAmzTargetAmazonPersonalizeDeleteCampaignHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
