import { Hono } from 'hono'
import { getSpotMarketRequestsIdHandler, deleteSpotMarketRequestsIdHandler } from '../routes'

export const spotMarketRequestsHandler = new Hono()
  .get(
    '/spot-market-requests/:id',
    getSpotMarketRequestsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/spot-market-requests/:id',
    deleteSpotMarketRequestsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
