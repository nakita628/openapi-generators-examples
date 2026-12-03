import { Hono } from 'hono'
import {
  getOutpostsHandler,
  postOutpostsHandler,
  getOutpostsOutpostIdHandler,
  deleteOutpostsOutpostIdHandler,
  patchOutpostsOutpostIdHandler,
  getOutpostsOutpostIdInstanceTypesHandler,
  getOutpostsOutpostIdAssetsHandler,
} from '../routes'

export const outpostsHandler = new Hono()
  .get(
    '/outposts',
    getOutpostsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/outposts',
    postOutpostsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/outposts/:OutpostId',
    getOutpostsOutpostIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/outposts/:OutpostId',
    deleteOutpostsOutpostIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/outposts/:OutpostId',
    patchOutpostsOutpostIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/outposts/:OutpostId/instanceTypes',
    getOutpostsOutpostIdInstanceTypesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/outposts/:OutpostId/assets',
    getOutpostsOutpostIdAssetsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
