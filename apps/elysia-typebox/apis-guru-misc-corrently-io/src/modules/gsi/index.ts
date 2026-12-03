import { Elysia } from 'elysia'
import {
  DispatchLocationSchema,
  ForecastItemSchema,
  MarketDataSchema,
} from '../../components/schemas'
import { GsiModel } from './model'

export const gsi = new Elysia()
  .model({
    DispatchLocation: DispatchLocationSchema,
    ForecastItem: ForecastItemSchema,
    MarketData: MarketDataSchema,
  })
  .get('/gsi/bestHour', ({ query }) => { throw new Error('Not implemented') }, {
    query: GsiModel.gsiBesthourQuery,
    response: { 200: GsiModel.gsiBesthourResponse200 },
    detail: {
      tags: ['GreenPowerIndex (GrünstromIndex)', 'SmartHome'],
      summary: 'Get best hour (with most regional green energy) in a given timeframe.',
      description:
        'Simple Wrapper around the GreenPowerIndex for easy integration into almost any SmartHome system that allows access to a JSON/REST Service This endpoint is designed to indicate if a device should be turned on or off. (Switch state).\n',
      operationId: 'gsiBesthour',
    },
  })
  .get('/gsi/dispatch', ({ query }) => { throw new Error('Not implemented') }, {
    query: GsiModel.gsiDispatchQuery,
    response: { 200: GsiModel.gsiDispatchResponse200 },
    detail: {
      tags: ['GreenPowerIndex (GrünstromIndex)', 'Dispatch (Green Energy Distribution API)'],
      summary: 'Dispatch (Green Energy Distribution Schedule)',
      description:
        'Dispatch of green energy has two aspects to consider:\n  - Availability of gerneration facility (depends on weather and installed capacity)\n  - Demand of energy\nUsing the green power index (GrünstromIndex) we have received a tool to automate distribution of energy in order to prevent redispatch situations. Doing this alows to opimize resource usage (tactical) and leverage data for investment planning (strategic).\n',
      operationId: 'gsiDispatch',
    },
  })
  .get('/gsi/marketdata', ({ query }) => { throw new Error('Not implemented') }, {
    query: GsiModel.gsiMarketdataQuery,
    response: { 200: GsiModel.gsiMarketdataResponse200 },
    detail: {
      tags: ['GreenPowerIndex (GrünstromIndex)'],
      summary: 'Marketdata',
      description:
        'Compatible to awattar (https://api.awattar.de/v1/marketdata) API interface but data comes from GreenPowerIndex instead of EPEXSpot.\n',
      operationId: 'gsiMarketdata',
    },
  })
  .get('/gsi/prediction', ({ query }) => { throw new Error('Not implemented') }, {
    query: GsiModel.gsiPredictionQuery,
    response: { 200: GsiModel.gsiPredictionResponse200 },
    detail: {
      tags: ['GreenPowerIndex (GrünstromIndex)'],
      summary: 'Prediction',
      description:
        'Retrieval the GreenPowerIndex (GrünstromIndex) for a given city (by zipcode) in Germany.\n',
      operationId: 'gsiPrediction',
    },
  })
