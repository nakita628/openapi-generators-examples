import { Hono } from 'hono'
import { postDescribeSavingsPlansOfferingsHandler } from '../routes'

export const describeSavingsPlansOfferingsHandler = new Hono().post(
  '/DescribeSavingsPlansOfferings',
  postDescribeSavingsPlansOfferingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
