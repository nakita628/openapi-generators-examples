import { Hono } from 'hono'
import { postPricingPreviewHandler } from '../routes'

export const pricingPreviewHandler = new Hono().post(
  '/pricing-preview',
  postPricingPreviewHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
