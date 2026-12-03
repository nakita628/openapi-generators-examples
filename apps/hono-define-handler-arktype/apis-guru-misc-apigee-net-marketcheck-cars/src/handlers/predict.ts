import { Hono } from 'hono'
import {
  getPredictCarPriceHandler,
  getPredictCarUkFmvHandler,
  getPredictCarUkPriceHandler,
} from '../routes'

export const predictHandler = new Hono()
  .get(
    '/predict/car/price',
    getPredictCarPriceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/predict/car/uk/fmv',
    getPredictCarUkFmvHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/predict/car/uk/price',
    getPredictCarUkPriceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
