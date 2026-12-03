import { Elysia } from 'elysia'
import { FluxSchema } from '../../components/schemas'
import { TrappedModel } from './model'

export const trapped = new Elysia()
  .model({ Flux: FluxSchema })
  .get('/trapped/flux_mean', ({ query }) => { throw new Error('Not implemented') }, {
    query: TrappedModel.appApiEndpointsTrappedRadiationCalculateFluxMeanQuery,
    response: { 200: 'Flux' },
    detail: {
      tags: ['trapped'],
      summary: 'Calculate mean particle flux\n',
      description: 'at given coordinates and date-time.\n',
      operationId: 'app.api.endpoints.TrappedRadiation.calculate_flux_mean',
    },
  })
  .get('/trapped/flux_percentile', ({ query }) => { throw new Error('Not implemented') }, {
    query: TrappedModel.appApiEndpointsTrappedRadiationCalculateFluxPercentileQuery,
    response: { 200: 'Flux' },
    detail: {
      tags: ['trapped'],
      summary: 'Calculate percentile particle flux\n',
      description: 'at given coordinates and date-time.\n',
      operationId: 'app.api.endpoints.TrappedRadiation.calculate_flux_percentile',
    },
  })
