import { Hono } from 'hono'
import {
  getPriceRampsHandler,
  postPriceRampsHandler,
  postPriceRampsPriceRampIdDeleteHandler,
  getPriceRampsPriceRampIdHandler,
  postPriceRampsPriceRampIdHandler,
} from '../routes'

export const priceRampsHandler = new Hono()
  .get(
    '/price_ramps',
    getPriceRampsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/price_ramps',
    postPriceRampsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/price_ramps/:price-ramp-id/delete',
    postPriceRampsPriceRampIdDeleteHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/price_ramps/:price-ramp-id',
    getPriceRampsPriceRampIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/price_ramps/:price-ramp-id',
    postPriceRampsPriceRampIdHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
