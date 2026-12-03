import { Hono } from 'hono'
import {
  getSharedLinksHandler,
  postSharedLinksHandler,
  postSharedLinksLoginHandler,
  getSharedLinksMeHandler,
  getSharedLinksIdHandler,
  deleteSharedLinksIdHandler,
  patchSharedLinksIdHandler,
  putSharedLinksIdAssetsHandler,
  deleteSharedLinksIdAssetsHandler,
} from '../routes'

export const sharedLinksHandler = new Hono()
  .get(
    '/shared-links',
    getSharedLinksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/shared-links',
    postSharedLinksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/shared-links/login',
    postSharedLinksLoginHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shared-links/me',
    getSharedLinksMeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shared-links/:id',
    getSharedLinksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/shared-links/:id',
    deleteSharedLinksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/shared-links/:id',
    patchSharedLinksIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/shared-links/:id/assets',
    putSharedLinksIdAssetsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/shared-links/:id/assets',
    deleteSharedLinksIdAssetsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
