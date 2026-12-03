import { Hono } from 'hono'
import { getMarketdataExchangeComponentsHandler, getMarketdataSnapshotHandler } from '../routes'

export const marketdataHandler = new Hono()
  .get(
    '/marketdata/exchange_components',
    getMarketdataExchangeComponentsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketdata/snapshot',
    getMarketdataSnapshotHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
