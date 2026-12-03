import { Hono } from 'hono'
import { postDescribeSavingsPlanRatesHandler } from '../routes'

export const describeSavingsPlanRatesHandler = new Hono().post(
  '/DescribeSavingsPlanRates',
  postDescribeSavingsPlanRatesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
