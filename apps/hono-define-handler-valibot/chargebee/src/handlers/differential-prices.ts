import { Hono } from 'hono'
import {
  postDifferentialPricesDifferentialPriceIdDeleteHandler,
  getDifferentialPricesHandler,
  getDifferentialPricesDifferentialPriceIdHandler,
  postDifferentialPricesDifferentialPriceIdHandler,
} from '../routes'

export const differentialPricesHandler = new Hono()
  .post(
    '/differential_prices/:differential-price-id/delete',
    postDifferentialPricesDifferentialPriceIdDeleteHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/differential_prices',
    getDifferentialPricesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/differential_prices/:differential-price-id',
    getDifferentialPricesDifferentialPriceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/differential_prices/:differential-price-id',
    postDifferentialPricesDifferentialPriceIdHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
