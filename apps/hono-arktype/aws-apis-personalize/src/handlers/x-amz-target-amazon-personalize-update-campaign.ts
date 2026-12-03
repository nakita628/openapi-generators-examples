import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateCampaignRequestSchema } from '../components'

export const xAmzTargetAmazonPersonalizeUpdateCampaignHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.UpdateCampaign',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonPersonalize.UpdateCampaign'",
    }),
  ),
  sValidator('json', UpdateCampaignRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
