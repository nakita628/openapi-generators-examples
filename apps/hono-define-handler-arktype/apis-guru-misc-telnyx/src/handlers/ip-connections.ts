import { Hono } from 'hono'
import {
  getIpConnectionsHandler,
  postIpConnectionsHandler,
  getIpConnectionsIdHandler,
  deleteIpConnectionsIdHandler,
  patchIpConnectionsIdHandler,
} from '../routes'

export const ipConnectionsHandler = new Hono()
  .get(
    '/ip_connections',
    getIpConnectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ip_connections',
    postIpConnectionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ip_connections/:id',
    getIpConnectionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ip_connections/:id',
    deleteIpConnectionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ip_connections/:id',
    patchIpConnectionsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
