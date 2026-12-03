import { Hono } from 'hono'
import {
  getConnectionsHandler,
  postConnectionsHandler,
  getConnectionsConnectionIdHandler,
  deleteConnectionsConnectionIdHandler,
  patchConnectionsConnectionIdHandler,
} from '../routes'

export const connectionsHandler = new Hono()
  .get(
    '/connections',
    getConnectionsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/connections',
    postConnectionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/connections/:connection_id',
    getConnectionsConnectionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/connections/:connection_id',
    deleteConnectionsConnectionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/connections/:connection_id',
    patchConnectionsConnectionIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
