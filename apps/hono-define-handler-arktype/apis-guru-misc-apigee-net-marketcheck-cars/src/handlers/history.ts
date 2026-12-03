import { Hono } from 'hono'
import { getHistoryCarUkVrmHandler, getHistoryCarVinHandler } from '../routes'

export const historyHandler = new Hono()
  .get(
    '/history/car/uk/:vrm',
    getHistoryCarUkVrmHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/history/car/:vin',
    getHistoryCarVinHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
