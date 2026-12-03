import { Hono } from 'hono'
import {
  getConnectionsHandler,
  postConnectionsHandler,
  getConnectionsConnectionIdHandler,
  deleteConnectionsConnectionIdHandler,
  patchConnectionsConnectionIdHandler,
  postConnectionsMetadataHandler,
  patchConnectionsMetadataHandler,
  postConnectionsConnectionIdToolsNameCallsHandler,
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
  .get(
    '/connections/:connectionId',
    getConnectionsConnectionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/connections/:connectionId',
    deleteConnectionsConnectionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/connections/:connectionId',
    patchConnectionsConnectionIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/connections/metadata',
    postConnectionsMetadataHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/connections/metadata',
    patchConnectionsMetadataHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/connections/:connectionId/tools/:name/calls',
    postConnectionsConnectionIdToolsNameCallsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
