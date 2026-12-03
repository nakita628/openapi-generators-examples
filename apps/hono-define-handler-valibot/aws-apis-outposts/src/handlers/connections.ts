import { Hono } from 'hono'
import { getConnectionsConnectionIdHandler, postConnectionsHandler } from '../routes'

export const connectionsHandler = new Hono()
  .get(
    '/connections/:ConnectionId',
    getConnectionsConnectionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/connections',
    postConnectionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
