import { Hono } from 'hono'
import { getPromotionsPriceoffersFlightsOndOriginDestinationHandler } from '../routes'

export const promotionsHandler = new Hono().get(
  '/promotions/priceoffers/flights/ond/:origin/:destination',
  getPromotionsPriceoffersFlightsOndOriginDestinationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
