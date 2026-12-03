import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeDescribeCampaignHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeDescribeCampaignHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeCampaign',
  postXAmzTargetAmazonPersonalizeDescribeCampaignHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
