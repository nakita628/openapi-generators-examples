import { Elysia } from 'elysia'
import { NetworkSchema, NetworkErasSchema } from '../../components/schemas'
import { NetworkModel } from './model'

export const network = new Elysia()
  .model({ Network: NetworkSchema, NetworkEras: NetworkErasSchema })
  .get('/network', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'Network',
      400: NetworkModel.getNetworkResponse400,
      403: NetworkModel.getNetworkResponse403,
      404: NetworkModel.getNetworkResponse404,
      418: NetworkModel.getNetworkResponse418,
      429: NetworkModel.getNetworkResponse429,
      500: NetworkModel.getNetworkResponse500,
    },
    detail: {
      tags: ['Cardano » Network'],
      summary: 'Network information',
      description: 'Return detailed network information.',
      operationId: 'getNetwork',
    },
  })
  .get('/network/eras', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'NetworkEras',
      400: NetworkModel.getNetworkErasResponse400,
      403: NetworkModel.getNetworkErasResponse403,
      404: NetworkModel.getNetworkErasResponse404,
      418: NetworkModel.getNetworkErasResponse418,
      425: NetworkModel.getNetworkErasResponse425,
      429: NetworkModel.getNetworkErasResponse429,
      500: NetworkModel.getNetworkErasResponse500,
    },
    detail: {
      tags: ['Cardano » Network'],
      summary: 'Query summary of blockchain eras',
      description:
        'Returns start and end of each era along with\nparameters that can vary between hard forks.\n',
      operationId: 'getNetworkEras',
    },
  })
