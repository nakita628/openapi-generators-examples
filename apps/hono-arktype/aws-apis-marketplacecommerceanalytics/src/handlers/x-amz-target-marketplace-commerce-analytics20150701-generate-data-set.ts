import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GenerateDataSetRequestSchema } from '../components'

export const xAmzTargetMarketplaceCommerceAnalytics20150701GenerateDataSetHandler = new Hono().post(
  '/#X-Amz-Target=MarketplaceCommerceAnalytics20150701.GenerateDataSet',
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
      'x-amz-target': "'MarketplaceCommerceAnalytics20150701.GenerateDataSet'",
    }),
  ),
  sValidator('json', GenerateDataSetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
