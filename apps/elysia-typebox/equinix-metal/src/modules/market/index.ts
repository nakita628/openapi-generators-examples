import { Elysia } from 'elysia'
import {
  ErrorSchema,
  SpotMarketPricesListSchema,
  SpotMarketPricesPerMetroListSchema,
  SpotMarketPricesPerMetroReportSchema,
  SpotPricesDatapointsSchema,
  SpotPricesDatapointsListSchema,
  SpotPricesHistoryReportSchema,
  SpotPricesPerBaremetalSchema,
  SpotPricesPerFacilitySchema,
  SpotPricesPerNewFacilitySchema,
  SpotPricesReportSchema,
} from '../../components/schemas'
import { MarketModel } from './model'

export const market = new Elysia()
  .model({
    Error: ErrorSchema,
    SpotMarketPricesList: SpotMarketPricesListSchema,
    SpotMarketPricesPerMetroList: SpotMarketPricesPerMetroListSchema,
    SpotMarketPricesPerMetroReport: SpotMarketPricesPerMetroReportSchema,
    SpotPricesDatapoints: SpotPricesDatapointsSchema,
    SpotPricesDatapointsList: SpotPricesDatapointsListSchema,
    SpotPricesHistoryReport: SpotPricesHistoryReportSchema,
    SpotPricesPerBaremetal: SpotPricesPerBaremetalSchema,
    SpotPricesPerFacility: SpotPricesPerFacilitySchema,
    SpotPricesPerNewFacility: SpotPricesPerNewFacilitySchema,
    SpotPricesReport: SpotPricesReportSchema,
  })
  .get('/market/spot/prices', ({ query }) => { throw new Error('Not implemented') }, {
    query: MarketModel.findSpotMarketPricesQuery,
    response: { 200: 'SpotMarketPricesList', 401: 'Error', 422: 'Error' },
    detail: {
      tags: ['SpotMarket'],
      summary: 'Get current spot market prices',
      description: 'Get Equinix Metal current spot market prices.',
      operationId: 'findSpotMarketPrices',
    },
  })
  .get('/market/spot/prices/history', ({ query }) => { throw new Error('Not implemented') }, {
    query: MarketModel.findSpotMarketPricesHistoryQuery,
    response: { 200: 'SpotPricesHistoryReport', 401: 'Error', 422: 'Error' },
    detail: {
      tags: ['SpotMarket'],
      summary: 'Get spot market prices for a given period of time',
      description:
        'Get spot market prices for a given plan and facility in a fixed period of time\n\n*Note: In the `200` response, the property `datapoints` contains arrays of `[float, integer]`.*',
      operationId: 'findSpotMarketPricesHistory',
    },
  })
  .get('/market/spot/prices/metros', ({ query }) => { throw new Error('Not implemented') }, {
    query: MarketModel.findMetroSpotMarketPricesQuery,
    response: { 200: 'SpotMarketPricesPerMetroList', 401: 'Error', 422: 'Error' },
    detail: {
      tags: ['SpotMarket'],
      summary: 'Get current spot market prices for metros',
      description: 'Get Equinix Metal current spot market prices for all metros.',
      operationId: 'findMetroSpotMarketPrices',
    },
  })
