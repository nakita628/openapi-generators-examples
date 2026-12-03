import { Hono } from 'hono'
import {
  getConnectionsHandler,
  putConnectionsHandler,
  postConnectionsHandler,
  getConnectionsCountHandler,
  getConnectionsIdHandler,
  putConnectionsIdHandler,
  deleteConnectionsIdHandler,
  putConnectionsIdDisableHandler,
  putConnectionsIdArchiveHandler,
  putConnectionsIdEnableHandler,
  putConnectionsIdUnarchiveHandler,
  putConnectionsIdPauseHandler,
  putConnectionsIdUnpauseHandler,
} from '../routes'

export const connectionsHandler = new Hono()
  .get(
    '/connections',
    getConnectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/connections',
    putConnectionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/connections',
    postConnectionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/connections/count',
    getConnectionsCountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/connections/:id',
    getConnectionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/connections/:id',
    putConnectionsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/connections/:id',
    deleteConnectionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/connections/:id/disable',
    putConnectionsIdDisableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/connections/:id/archive',
    putConnectionsIdArchiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/connections/:id/enable',
    putConnectionsIdEnableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/connections/:id/unarchive',
    putConnectionsIdUnarchiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/connections/:id/pause',
    putConnectionsIdPauseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/connections/:id/unpause',
    putConnectionsIdUnpauseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
