import { Hono } from 'hono'
import { getTrappedFluxMeanHandler, getTrappedFluxPercentileHandler } from '../routes'

export const trappedHandler = new Hono()
  .get(
    '/trapped/flux_mean',
    getTrappedFluxMeanHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/trapped/flux_percentile',
    getTrappedFluxPercentileHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
