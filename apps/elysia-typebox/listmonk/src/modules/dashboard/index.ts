import { Elysia } from 'elysia'
import { DashboardChartSchema, DashboardCountSchema } from '../../components/schemas'
import { DashboardModel } from './model'

export const dashboard = new Elysia()
  .model({ DashboardChart: DashboardChartSchema, DashboardCount: DashboardCountSchema })
  .get('/dashboard/charts', () => { throw new Error('Not implemented') }, {
    response: { 200: DashboardModel.getDashboardChartsResponse200 },
    detail: {
      tags: ['Miscellaneous'],
      description: 'returns chart data points to render on the dashboard.',
      operationId: 'getDashboardCharts',
    },
  })
  .get('/dashboard/counts', () => { throw new Error('Not implemented') }, {
    response: { 200: DashboardModel.getDashboardCountsResponse200 },
    detail: {
      tags: ['Miscellaneous'],
      description: 'returns stats counts to show on the dashboard',
      operationId: 'getDashboardCounts',
    },
  })
