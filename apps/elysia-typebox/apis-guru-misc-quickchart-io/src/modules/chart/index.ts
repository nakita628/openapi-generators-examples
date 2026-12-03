import { Elysia, t } from 'elysia'
import { ChartModel } from './model'

export const chart = new Elysia()
  .get('/chart', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChartModel.getChartQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Generate a chart (GET)',
      description: 'Generate a chart based on the provided parameters.',
      operationId: 'getChart',
    },
  })
  .post('/chart', ({ body }) => { throw new Error('Not implemented') }, {
    body: ChartModel.postChartBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Generate a chart (POST)',
      description: 'Generate a chart based on the provided configuration in the request body.',
      operationId: 'postChart',
    },
  })
