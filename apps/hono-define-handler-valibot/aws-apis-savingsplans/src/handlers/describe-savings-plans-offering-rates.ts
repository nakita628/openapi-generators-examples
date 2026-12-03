import { Hono } from 'hono'
import { postDescribeSavingsPlansOfferingRatesHandler } from '../routes'

export const describeSavingsPlansOfferingRatesHandler = new Hono().post(
  '/DescribeSavingsPlansOfferingRates',
  postDescribeSavingsPlansOfferingRatesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
