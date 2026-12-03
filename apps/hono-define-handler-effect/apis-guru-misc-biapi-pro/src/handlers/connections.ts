import { Hono } from 'hono'
import {
  getConnectionsHandler,
  getConnectionsIdConnectionLogsHandler,
  getConnectionsIdConnectionSourcesHandler,
  putConnectionsIdConnectionSourcesIdSourceHandler,
  postConnectionsIdConnectionSourcesIdSourceHandler,
  deleteConnectionsIdConnectionSourcesIdSourceHandler,
} from '../routes'

export const connectionsHandler = new Hono()
  .get(
    '/connections',
    getConnectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/connections/:id_connection/logs',
    getConnectionsIdConnectionLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/connections/:id_connection/sources',
    getConnectionsIdConnectionSourcesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/connections/:id_connection/sources/:id_source',
    putConnectionsIdConnectionSourcesIdSourceHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/connections/:id_connection/sources/:id_source',
    postConnectionsIdConnectionSourcesIdSourceHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/connections/:id_connection/sources/:id_source',
    deleteConnectionsIdConnectionSourcesIdSourceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
