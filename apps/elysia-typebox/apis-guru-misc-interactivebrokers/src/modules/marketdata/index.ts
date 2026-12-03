import { Elysia, t } from 'elysia'
import { MarketdataModel } from './model'

export const marketdata = new Elysia()
  .get('/marketdata/exchange_components', () => { throw new Error('Not implemented') }, {
    response: {
      200: MarketdataModel.getMarketdataExchange_componentsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      408: t.Void(),
    },
    detail: {
      tags: ['Market Data'],
      summary: 'Exchange Components',
      description:
        "This endpoint provides a bit mapping for the bid/ask/last 'market' values in the snapshot response. ",
      operationId: 'getMarketdataExchange_components',
    },
  })
  .get('/marketdata/snapshot', ({ body }) => { throw new Error('Not implemented') }, {
    body: MarketdataModel.getMarketdataSnapshotBody,
    response: {
      200: MarketdataModel.getMarketdataSnapshotResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      408: t.Void(),
    },
    detail: {
      tags: ['Market Data'],
      summary: 'Market Data Snapshot',
      description:
        "This endpoint allows the consumer to request a market data snapshot for one or more trading products. \nConsumers need to provide unique identifiers (conids) for the products in the IB product database (retrievable using the /secdef endpoint). The 'market' values are integers whose bits indicate the exchange(s) making up the quote. \n\nThe mapping of bit to exchange is obtained from the marketdata/exchange_component endpoint. For example, if a bid has a 'market' value of 5 and the exchange_component result has the map \n0 => NYSE, 1 => ISLAND, 2 => ARCA then the exchanges contributing to the bid size are NYSE and ARCA. \n\nSimilarly, if market=2, then only ISLAND is contributing.\n",
      operationId: 'getMarketdataSnapshot',
    },
  })
