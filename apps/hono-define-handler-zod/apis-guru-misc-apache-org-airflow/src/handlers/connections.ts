import { Hono } from 'hono'
import {
  getConnectionsHandler,
  postConnectionsHandler,
  postConnectionsTestHandler,
  getConnectionsConnectionIdHandler,
  deleteConnectionsConnectionIdHandler,
  patchConnectionsConnectionIdHandler,
} from '../routes'

export const connectionsHandler = new Hono()
  .get(
    '/connections',
    getConnectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/connections',
    postConnectionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/connections/test',
    postConnectionsTestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/connections/:connection_id',
    getConnectionsConnectionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/connections/:connection_id',
    deleteConnectionsConnectionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/connections/:connection_id',
    patchConnectionsConnectionIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
