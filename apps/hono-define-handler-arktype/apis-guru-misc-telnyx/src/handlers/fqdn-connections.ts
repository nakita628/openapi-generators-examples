import { Hono } from 'hono'
import {
  getFqdnConnectionsHandler,
  postFqdnConnectionsHandler,
  getFqdnConnectionsIdHandler,
  deleteFqdnConnectionsIdHandler,
  patchFqdnConnectionsIdHandler,
} from '../routes'

export const fqdnConnectionsHandler = new Hono()
  .get(
    '/fqdn_connections',
    getFqdnConnectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/fqdn_connections',
    postFqdnConnectionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fqdn_connections/:id',
    getFqdnConnectionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/fqdn_connections/:id',
    deleteFqdnConnectionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/fqdn_connections/:id',
    patchFqdnConnectionsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
