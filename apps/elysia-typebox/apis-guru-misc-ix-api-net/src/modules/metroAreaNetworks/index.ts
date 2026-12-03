import { Elysia } from 'elysia'
import {
  MetroAreaNetworkSchema,
  MetroAreaNetworkPartialSchema,
  ProblemResponseSchema,
  ProblemResponsePartialSchema,
} from '../../components/schemas'
import { MetroAreaNetworksModel } from './model'

export const metroAreaNetworks = new Elysia()
  .model({
    MetroAreaNetwork: MetroAreaNetworkSchema,
    MetroAreaNetworkPartial: MetroAreaNetworkPartialSchema,
    ProblemResponse: ProblemResponseSchema,
    ProblemResponsePartial: ProblemResponsePartialSchema,
  })
  .get('/metro-area-networks', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetroAreaNetworksModel.metro_area_networks_listQuery,
    response: {
      200: MetroAreaNetworksModel.metro_area_networks_listResponse200,
      400: MetroAreaNetworksModel.metro_area_networks_listResponse400,
      401: MetroAreaNetworksModel.metro_area_networks_listResponse401,
      403: MetroAreaNetworksModel.metro_area_networks_listResponse403,
    },
    detail: {
      tags: ['metro-area-networks'],
      description: 'List all MetroAreaNetworks',
      operationId: 'metro_area_networks_list',
    },
  })
  .get('/metro-area-networks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MetroAreaNetworksModel.metro_area_networks_readParams,
    response: {
      200: 'MetroAreaNetwork',
      401: MetroAreaNetworksModel.metro_area_networks_readResponse401,
      403: MetroAreaNetworksModel.metro_area_networks_readResponse403,
      404: MetroAreaNetworksModel.metro_area_networks_readResponse404,
    },
    detail: {
      tags: ['metro-area-networks'],
      description: 'Retrieve a MetroAreaNetwork',
      operationId: 'metro_area_networks_read',
    },
  })
