import { Hono } from 'hono'
import {
  getSalesReverbHandler,
  getSalesSellerHandler,
  postSalesSaleIdListingsHandler,
  deleteSalesSaleIdListingsHandler,
  getSalesSlugHandler,
} from '../routes'

export const salesHandler = new Hono()
  .get(
    '/sales/reverb',
    getSalesReverbHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sales/seller',
    getSalesSellerHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sales/:sale_id/listings',
    postSalesSaleIdListingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sales/:sale_id/listings',
    deleteSalesSaleIdListingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sales/:slug',
    getSalesSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
