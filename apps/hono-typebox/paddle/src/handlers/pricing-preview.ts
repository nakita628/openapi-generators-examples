import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { TransactionPricingPreviewRequestSchema } from '../components'

export const pricingPreviewHandler = new Hono().post(
  '/pricing-preview',
  tbValidator('json', TransactionPricingPreviewRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
