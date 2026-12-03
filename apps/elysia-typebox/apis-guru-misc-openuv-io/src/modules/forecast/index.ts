import { Elysia } from 'elysia'
import { ForecastSchema, ForecastResultSchema } from '../../components/schemas'
import { ForecastModel } from './model'

export const forecast = new Elysia()
  .model({ Forecast: ForecastSchema, ForecastResult: ForecastResultSchema })
  .get('/forecast', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ForecastModel.getForecastQuery,
    headers: ForecastModel.getForecastHeaders,
    response: { 200: ForecastModel.getForecastResponse200 },
    detail: {
      tags: [],
      description:
        'Get hourly UV Index Forecast by location and date. Optional altitude, ozone level and datetime could be provided.',
      operationId: 'getForecast',
    },
  })
