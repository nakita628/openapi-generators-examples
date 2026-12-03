import { Hono } from 'hono'
import { getEstimatesPriceHandler, getEstimatesTimeHandler } from '../routes'

export const estimatesHandler = new Hono()
  .get(
    '/estimates/price',
    getEstimatesPriceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/estimates/time',
    getEstimatesTimeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
