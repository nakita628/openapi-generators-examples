import { Hono } from 'hono'
import {
  getNetworkServiceConfigsHandler,
  postNetworkServiceConfigsHandler,
  getNetworkServiceConfigsIdHandler,
  putNetworkServiceConfigsIdHandler,
  deleteNetworkServiceConfigsIdHandler,
  patchNetworkServiceConfigsIdHandler,
  getNetworkServiceConfigsIdCancellationPolicyHandler,
} from '../routes'

export const networkServiceConfigsHandler = new Hono()
  .get(
    '/network-service-configs',
    getNetworkServiceConfigsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/network-service-configs',
    postNetworkServiceConfigsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/network-service-configs/:id',
    getNetworkServiceConfigsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/network-service-configs/:id',
    putNetworkServiceConfigsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/network-service-configs/:id',
    deleteNetworkServiceConfigsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/network-service-configs/:id',
    patchNetworkServiceConfigsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/network-service-configs/:id/cancellation-policy',
    getNetworkServiceConfigsIdCancellationPolicyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
