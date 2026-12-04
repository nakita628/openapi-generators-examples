import { Hono } from 'hono'
import { getConnectionsHandler, deleteConnectionsConnectionIDHandler } from '../routes'

export const connectionsHandler = new Hono()
  .get(
    '/connections',
    getConnectionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/connections/:connectionID',
    deleteConnectionsConnectionIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
