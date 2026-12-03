import { Hono } from 'hono'
import {
  getPortalsHandler,
  postPortalsHandler,
  getPortalsPortalIdHandler,
  putPortalsPortalIdHandler,
  deletePortalsPortalIdHandler,
} from '../routes'

export const portalsHandler = new Hono()
  .get(
    '/portals',
    getPortalsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portals',
    postPortalsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/portals/:portalId',
    getPortalsPortalIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/portals/:portalId',
    putPortalsPortalIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/portals/:portalId',
    deletePortalsPortalIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
