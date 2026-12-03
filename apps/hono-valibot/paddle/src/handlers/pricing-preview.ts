import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { TransactionPricingPreviewRequestSchema } from '../components'

export const pricingPreviewHandler = new Hono().post(
  '/pricing-preview',
  sValidator('json', TransactionPricingPreviewRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
