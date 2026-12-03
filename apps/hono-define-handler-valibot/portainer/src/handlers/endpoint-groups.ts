import { Hono } from 'hono'
import {
  getEndpointGroupsHandler,
  postEndpointGroupsHandler,
  getEndpointGroupsIdHandler,
  putEndpointGroupsIdHandler,
  deleteEndpointGroupsIdHandler,
  putEndpointGroupsIdEndpointsEndpointIdHandler,
  deleteEndpointGroupsIdEndpointsEndpointIdHandler,
} from '../routes'

export const endpointGroupsHandler = new Hono()
  .get(
    '/endpoint_groups',
    getEndpointGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/endpoint_groups',
    postEndpointGroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoint_groups/:id',
    getEndpointGroupsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/endpoint_groups/:id',
    putEndpointGroupsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/endpoint_groups/:id',
    deleteEndpointGroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/endpoint_groups/:id/endpoints/:endpointId',
    putEndpointGroupsIdEndpointsEndpointIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/endpoint_groups/:id/endpoints/:endpointId',
    deleteEndpointGroupsIdEndpointsEndpointIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
