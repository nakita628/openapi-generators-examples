import { Hono } from 'hono'
import {
  getCmsUrlRedirects202609Handler,
  postCmsUrlRedirects202609Handler,
  getCmsUrlRedirects202609UrlMappingsHandler,
  postCmsUrlRedirects202609UrlMappingsHandler,
  getCmsUrlRedirects202609UrlMappingsIdHandler,
  deleteCmsUrlRedirects202609UrlMappingsIdHandler,
  getCmsUrlRedirects202609UrlRedirectIdHandler,
  deleteCmsUrlRedirects202609UrlRedirectIdHandler,
  patchCmsUrlRedirects202609UrlRedirectIdHandler,
} from '../routes'

export const cmsHandler = new Hono()
  .get(
    '/cms/url-redirects/2026-09',
    getCmsUrlRedirects202609Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/url-redirects/2026-09',
    postCmsUrlRedirects202609Handler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/url-redirects/2026-09/url-mappings',
    getCmsUrlRedirects202609UrlMappingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/url-redirects/2026-09/url-mappings',
    postCmsUrlRedirects202609UrlMappingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/url-redirects/2026-09/url-mappings/:id',
    getCmsUrlRedirects202609UrlMappingsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cms/url-redirects/2026-09/url-mappings/:id',
    deleteCmsUrlRedirects202609UrlMappingsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/url-redirects/2026-09/:urlRedirectId',
    getCmsUrlRedirects202609UrlRedirectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cms/url-redirects/2026-09/:urlRedirectId',
    deleteCmsUrlRedirects202609UrlRedirectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/cms/url-redirects/2026-09/:urlRedirectId',
    patchCmsUrlRedirects202609UrlRedirectIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
