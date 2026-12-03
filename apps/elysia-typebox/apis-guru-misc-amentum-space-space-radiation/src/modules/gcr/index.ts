import { Elysia } from 'elysia'
import { FluxAtEnergySchema } from '../../components/schemas'
import { GcrModel } from './model'

export const gcr = new Elysia()
  .model({ FluxAtEnergy: FluxAtEnergySchema })
  .get('/gcr/flux_dlr', ({ query }) => { throw new Error('Not implemented') }, {
    query: GcrModel.appApiEndpointsGCRCalculateDlrFluxQuery,
    response: { 200: 'FluxAtEnergy' },
    detail: {
      tags: ['gcr'],
      summary: 'Calculate particle flux \n',
      description: 'for the given energy, atomic number, and date.\n',
      operationId: 'app.api.endpoints.GCR.calculate_dlr_flux',
    },
  })
