import { Elysia } from 'elysia'
import { StatisticsModel } from './model'

export const statistics = new Elysia().get('/statistics/charging', ({ query }) => { throw new Error('Not implemented') }, {
  query: StatisticsModel.getStatisticsChargingQuery,
  response: { 200: StatisticsModel.getStatisticsChargingResponse200 },
  detail: {
    tags: ['Statistics'],
    summary: 'Get User Charging Statistics',
    description:
      'Returns a normalized timeseries of statistics about power consumption and price for the User.',
    operationId: 'getStatisticsCharging',
    security: [{ UserAccessToken: [] }],
  },
})
