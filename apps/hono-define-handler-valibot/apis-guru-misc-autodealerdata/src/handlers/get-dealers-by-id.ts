import { Hono } from 'hono'
import { getGetDealersByIDHandler } from '../routes'

export const getDealersByIdHandler = new Hono().get(
  '/getDealersByID',
  getGetDealersByIDHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
