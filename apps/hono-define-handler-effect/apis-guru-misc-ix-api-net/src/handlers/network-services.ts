import { Hono } from 'hono'
import {
  getNetworkServicesHandler,
  postNetworkServicesHandler,
  getNetworkServicesIdHandler,
  putNetworkServicesIdHandler,
  deleteNetworkServicesIdHandler,
  patchNetworkServicesIdHandler,
  getNetworkServicesIdCancellationPolicyHandler,
  getNetworkServicesIdChangeRequestHandler,
  postNetworkServicesIdChangeRequestHandler,
  deleteNetworkServicesIdChangeRequestHandler,
} from '../routes'

export const networkServicesHandler = new Hono()
  .get(
    '/network-services',
    getNetworkServicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/network-services',
    postNetworkServicesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/network-services/:id',
    getNetworkServicesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/network-services/:id',
    putNetworkServicesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/network-services/:id',
    deleteNetworkServicesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/network-services/:id',
    patchNetworkServicesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/network-services/:id/cancellation-policy',
    getNetworkServicesIdCancellationPolicyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/network-services/:id/change-request',
    getNetworkServicesIdChangeRequestHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/network-services/:id/change-request',
    postNetworkServicesIdChangeRequestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/network-services/:id/change-request',
    deleteNetworkServicesIdChangeRequestHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
