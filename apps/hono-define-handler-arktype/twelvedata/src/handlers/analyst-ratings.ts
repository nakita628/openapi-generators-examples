import { Hono } from 'hono'
import { getAnalystRatingsLightHandler, getAnalystRatingsUsEquitiesHandler } from '../routes'

export const analystRatingsHandler = new Hono()
  .get(
    '/analyst_ratings/light',
    getAnalystRatingsLightHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/analyst_ratings/us_equities',
    getAnalystRatingsUsEquitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
