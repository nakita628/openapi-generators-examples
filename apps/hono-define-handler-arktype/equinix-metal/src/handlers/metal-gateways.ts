import { Hono } from 'hono'
import {
  getMetalGatewaysIdHandler,
  deleteMetalGatewaysIdHandler,
  getMetalGatewaysIdBgpDynamicNeighborsHandler,
  postMetalGatewaysIdBgpDynamicNeighborsHandler,
  getMetalGatewaysIdIpsHandler,
  postMetalGatewaysIdIpsHandler,
} from '../routes'

export const metalGatewaysHandler = new Hono()
  .get(
    '/metal-gateways/:id',
    getMetalGatewaysIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/metal-gateways/:id',
    deleteMetalGatewaysIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metal-gateways/:id/bgp-dynamic-neighbors',
    getMetalGatewaysIdBgpDynamicNeighborsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/metal-gateways/:id/bgp-dynamic-neighbors',
    postMetalGatewaysIdBgpDynamicNeighborsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metal-gateways/:id/ips',
    getMetalGatewaysIdIpsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/metal-gateways/:id/ips',
    postMetalGatewaysIdIpsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
