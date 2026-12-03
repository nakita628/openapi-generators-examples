import { Elysia } from 'elysia'
import {
  BasePopularSchema,
  ErrorSchema,
  PopularCarsSchema,
  SalesStatsSchema,
} from '../../components/schemas'
import { PopularModel } from './model'

export const popular = new Elysia()
  .model({
    BasePopular: BasePopularSchema,
    Error: ErrorSchema,
    PopularCars: PopularCarsSchema,
    SalesStats: SalesStatsSchema,
  })
  .get('/popular/cars', ({ query }) => { throw new Error('Not implemented') }, {
    query: PopularModel.getPopularCarsQuery,
    response: { 200: 'PopularCars', default: 'Error' },
    detail: {
      tags: ['Cars Market API'],
      summary: 'Get make model wise top 50 popular cars on national, state, city level',
      description: 'Get make model wise top 50 popular cars on national, state, city level',
      operationId: 'getPopularCars',
    },
  })
