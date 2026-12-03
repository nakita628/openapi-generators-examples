import { Elysia } from 'elysia'
import {
  ErrorSchema,
  FareValueSchema,
  PredictedSpecsSchema,
  PricePredictionSchema,
} from '../../components/schemas'
import { PredictModel } from './model'

export const predict = new Elysia()
  .model({
    Error: ErrorSchema,
    FareValue: FareValueSchema,
    PredictedSpecs: PredictedSpecsSchema,
    PricePrediction: PricePredictionSchema,
  })
  .get('/predict/car/price', ({ query }) => { throw new Error('Not implemented') }, {
    query: PredictModel.predictCarPriceQuery,
    response: { 200: 'PricePrediction', default: 'Error' },
    detail: {
      tags: ['Cars Market API'],
      summary: "Predict car price based on it's specifications",
      description: "Predict car price based on it's specifications",
      operationId: 'predictCarPrice',
    },
  })
  .get('/predict/car/uk/fmv', ({ query }) => { throw new Error('Not implemented') }, {
    query: PredictModel.fareValueQuery,
    response: { 200: 'FareValue', default: 'Error' },
    detail: {
      tags: ['Cars Market API'],
      summary: 'Predict fare value of car for UK based on YMMT & miles',
      description: 'Predict fare value of car for UK based on YMMT & miles',
      operationId: 'fareValue',
    },
  })
  .get('/predict/car/uk/price', ({ query }) => { throw new Error('Not implemented') }, {
    query: PredictModel.predictUkCarPriceQuery,
    response: { 200: 'PricePrediction', default: 'Error' },
    detail: {
      tags: ['Cars Market API'],
      summary: "Predict car price for UK based on it's specifications",
      description: "Predict car price for UK based on it's specifications",
      operationId: 'predictUkCarPrice',
    },
  })
