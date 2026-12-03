import { Hono } from 'hono'
import {
  getConnectionsConnectionIdHandler,
  putConnectionsConnectionIdHandler,
  deleteConnectionsConnectionIdHandler,
  getConnectionsConnectionIdEventsHandler,
  getConnectionsConnectionIdPortsHandler,
  getConnectionsConnectionIdVirtualCircuitsHandler,
  getConnectionsConnectionIdPortsIdHandler,
  getConnectionsConnectionIdPortsIdEventsHandler,
  getConnectionsConnectionIdPortsPortIdVirtualCircuitsHandler,
  postConnectionsConnectionIdPortsPortIdVirtualCircuitsHandler,
} from '../routes'

export const connectionsHandler = new Hono()
  .get(
    '/connections/:connection_id',
    getConnectionsConnectionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/connections/:connection_id',
    putConnectionsConnectionIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/connections/:connection_id',
    deleteConnectionsConnectionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/connections/:connection_id/events',
    getConnectionsConnectionIdEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/connections/:connection_id/ports',
    getConnectionsConnectionIdPortsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/connections/:connection_id/virtual-circuits',
    getConnectionsConnectionIdVirtualCircuitsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/connections/:connection_id/ports/:id',
    getConnectionsConnectionIdPortsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/connections/:connection_id/ports/:id/events',
    getConnectionsConnectionIdPortsIdEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/connections/:connection_id/ports/:port_id/virtual-circuits',
    getConnectionsConnectionIdPortsPortIdVirtualCircuitsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/connections/:connection_id/ports/:port_id/virtual-circuits',
    postConnectionsConnectionIdPortsPortIdVirtualCircuitsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
