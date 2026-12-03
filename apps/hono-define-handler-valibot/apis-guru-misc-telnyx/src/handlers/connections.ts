import { Hono } from 'hono'
import { getConnectionsHandler, getConnectionsIdHandler } from '../routes'

export const connectionsHandler = new Hono()
  .get(
    '/connections',
    getConnectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/connections/:id',
    getConnectionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
