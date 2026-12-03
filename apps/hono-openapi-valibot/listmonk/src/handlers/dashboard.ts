import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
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
            'application/json': {
              schema: resolver(v.partial(v.object({ data: DashboardChartSchema }))),
            },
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
            'application/json': {
              schema: resolver(v.partial(v.object({ data: DashboardCountSchema }))),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
