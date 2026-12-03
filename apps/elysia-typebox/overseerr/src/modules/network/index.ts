import { Elysia } from 'elysia'
import { ProductionCompanySchema } from '../../components/schemas'
import { NetworkModel } from './model'

export const network = new Elysia()
  .model({ ProductionCompany: ProductionCompanySchema })
  .get('/network/:networkId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworkModel.getNetworkByNetworkIdParams,
    response: { 200: 'ProductionCompany' },
    detail: {
      tags: ['tmdb'],
      summary: 'Get TV network details',
      description: 'Returns TV network details in a JSON object.',
      operationId: 'getNetworkByNetworkId',
    },
  })
