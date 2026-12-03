import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { DashboardChartSchema, DashboardCountSchema } from '../components'

export const dashboardHandler = new Hono()
  .get(
    '/dashboard/charts',
    describeRoute({
      tags: ['Miscellaneous'],
      description: 'returns chart data points to render on the dashboard.',
      operationId: 'getDashboardCharts',
      responses: {
        '200': {
          description: 'chart data points',
          content: {
            'application/json': { schema: resolver(type({ 'data?': DashboardChartSchema })) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboard/counts',
    describeRoute({
      tags: ['Miscellaneous'],
      description: 'returns stats counts to show on the dashboard',
      operationId: 'getDashboardCounts',
      responses: {
        '200': {
          description: 'stat counts',
          content: {
            'application/json': { schema: resolver(type({ 'data?': DashboardCountSchema })) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
