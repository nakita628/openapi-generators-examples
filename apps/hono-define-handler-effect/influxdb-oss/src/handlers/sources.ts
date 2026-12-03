import { Hono } from 'hono'
import {
  getSourcesHandler,
  postSourcesHandler,
  getSourcesSourceIDHandler,
  deleteSourcesSourceIDHandler,
  patchSourcesSourceIDHandler,
  getSourcesSourceIDHealthHandler,
  getSourcesSourceIDBucketsHandler,
} from '../routes'

export const sourcesHandler = new Hono()
  .get(
    '/sources',
    getSourcesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sources',
    postSourcesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/:sourceID',
    getSourcesSourceIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sources/:sourceID',
    deleteSourcesSourceIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sources/:sourceID',
    patchSourcesSourceIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/:sourceID/health',
    getSourcesSourceIDHealthHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sources/:sourceID/buckets',
    getSourcesSourceIDBucketsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
