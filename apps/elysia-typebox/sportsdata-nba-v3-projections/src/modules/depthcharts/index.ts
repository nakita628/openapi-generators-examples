import { Elysia } from 'elysia'
import { DepthChartSchema, TeamDepthChartSchema } from '../../components/schemas'
import { DepthchartsModel } from './model'

export const depthcharts = new Elysia()
  .model({ DepthChart: DepthChartSchema, TeamDepthChart: TeamDepthChartSchema })
  .get('/:format/DepthCharts', ({ params }) => { throw new Error('Not implemented') }, {
    params: DepthchartsModel.DepthChartsParams,
    response: { 200: DepthchartsModel.DepthChartsResponse200 },
    detail: {
      tags: [],
      summary: 'Depth Charts',
      description: 'This endpoint provides a depth chart for each NBA team.',
      operationId: 'DepthCharts',
    },
  })
