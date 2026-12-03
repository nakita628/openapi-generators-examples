import { Hono } from 'hono'
import {
  deleteV1AftermarketListingsHandler,
  postV1AftermarketListingsExpiryHandler,
} from '../routes'

export const v1Handler = new Hono()
  .delete(
    '/v1/aftermarket/listings',
    deleteV1AftermarketListingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/aftermarket/listings/expiry',
    postV1AftermarketListingsExpiryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
