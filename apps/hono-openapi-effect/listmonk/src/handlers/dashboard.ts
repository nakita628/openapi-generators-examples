import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(DashboardChartSchema) }),
                ),
              ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(DashboardCountSchema) }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
