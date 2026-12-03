import { Hono } from 'hono'
import { postXAmzTargetAmazonPersonalizeListCampaignsHandler } from '../routes'

export const xAmzTargetAmazonPersonalizeListCampaignsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.ListCampaigns',
  postXAmzTargetAmazonPersonalizeListCampaignsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
