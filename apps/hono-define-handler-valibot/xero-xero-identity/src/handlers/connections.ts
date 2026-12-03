import { Hono } from 'hono'
import { getConnectionsHandler, deleteConnectionsIdHandler } from '../routes'

export const connectionsHandler = new Hono()
  .get(
    '/Connections',
    getConnectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Connections/:id',
    deleteConnectionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
