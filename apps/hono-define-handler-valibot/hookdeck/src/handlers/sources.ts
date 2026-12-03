import { Hono } from 'hono'
import {
  getSourcesHandler,
  putSourcesHandler,
  postSourcesHandler,
  getSourcesIdHandler,
  putSourcesIdHandler,
  deleteSourcesIdHandler,
  putSourcesIdDisableHandler,
  putSourcesIdArchiveHandler,
  putSourcesIdEnableHandler,
  putSourcesIdUnarchiveHandler,
} from '../routes'

export const sourcesHandler = new Hono()
  .get(
    '/sources',
    getSourcesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sources',
    putSourcesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sources',
    postSourcesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/:id',
    getSourcesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sources/:id',
    putSourcesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sources/:id',
    deleteSourcesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sources/:id/disable',
    putSourcesIdDisableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sources/:id/archive',
    putSourcesIdArchiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sources/:id/enable',
    putSourcesIdEnableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sources/:id/unarchive',
    putSourcesIdUnarchiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
