import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TransactionPricingPreviewRequestSchema } from '../components'

export const pricingPreviewHandler = new Hono().post(
  '/pricing-preview',
  sValidator('json', Schema.toStandardSchemaV1(TransactionPricingPreviewRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
